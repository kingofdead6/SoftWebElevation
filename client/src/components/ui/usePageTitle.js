import { useEffect } from 'react';

const BRAND = 'SoftWebElevation';

// Sets the browser tab title for the current page.
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} — ${BRAND}` : `${BRAND} — Web, Mobile & Design Studio`;
  }, [title]);
};
