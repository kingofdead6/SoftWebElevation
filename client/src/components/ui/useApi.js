import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';

// Stale-while-revalidate cache for public API lists. The backend can take
// ~30s to wake up, so returning visitors get the last known data instantly.
const PREFIX = 'swe-cache:';
const inflight = new Map();

const readCache = (endpoint) => {
  try {
    const raw = localStorage.getItem(PREFIX + endpoint);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeCache = (endpoint, data) => {
  try {
    localStorage.setItem(PREFIX + endpoint, JSON.stringify(data));
  } catch {
    /* storage full or unavailable */
  }
};

// De-duplicates concurrent requests for the same endpoint.
const request = (endpoint) => {
  if (!inflight.has(endpoint)) {
    const promise = axios
      .get(`${API_BASE_URL}/${endpoint}`)
      .then((res) => {
        writeCache(endpoint, res.data);
        return res.data;
      })
      .finally(() => inflight.delete(endpoint));
    inflight.set(endpoint, promise);
  }
  return inflight.get(endpoint);
};

// Fire-and-forget warm-up so the backend starts waking as soon as the site loads.
export const prefetchApi = (endpoints) => {
  endpoints.forEach((endpoint) => request(endpoint).catch(() => {}));
};

const onlyMainPage = (list) => (Array.isArray(list) ? list.filter((item) => item.showOnMainPage) : []);

/** Returns the endpoint's items flagged `showOnMainPage`, served from cache first. */
export const useApi = (endpoint) => {
  const [data, setData] = useState(() => readCache(endpoint));
  const [loading, setLoading] = useState(() => readCache(endpoint) === null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    const cached = readCache(endpoint);
    setError(false);
    if (!cached) setLoading(true);
    try {
      setData(await request(endpoint));
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
      if (!cached) setError(true);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    load();
  }, [load]);

  return { data: onlyMainPage(data), loading, error, reload: load };
};

// Normalises a project document from the API for display.
export const mapProject = (project) => ({
  id: project._id,
  name: project.name,
  image: project.picture,
  description: project.description,
  technologies: project.techUsed || [],
  liveLink: project.liveSiteLink || '#',
});
