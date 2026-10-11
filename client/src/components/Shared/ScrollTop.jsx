import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const isAdmin = (path) => path.startsWith('/dashboard');

// Public pages reset scroll after their exit transition (see MainLayout),
// so this only handles navigation that involves the admin dashboard.
function ScrollToTop() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (isAdmin(pathname) || isAdmin(previous.current)) {
      window.scrollTo(0, 0);
    }
    previous.current = pathname;
  }, [pathname]);

  return null;
}

export default ScrollToTop;
