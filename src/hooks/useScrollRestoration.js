import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Track navigation type and last pathname globally
let isPopNavigation = false;
let lastPathname = '';

// Immediately detect popstate events before any other processing
if (typeof window !== 'undefined') {
  // Use capturing phase to detect popstate as early as possible
  window.addEventListener(
    'popstate',
    () => {
      isPopNavigation = true;
    },
    true
  );
}

export const useScrollRestoration = () => {
  const { pathname } = useLocation();
  const navigationTypeRef = useRef('push');
  const isFirstRenderRef = useRef(true);

  // useLayoutEffect runs BEFORE the browser paints, allowing scroll before first visual frame
  useLayoutEffect(() => {
    // Only proceed on route changes
    if (lastPathname === pathname && !isFirstRenderRef.current) {
      return;
    }

    // On first render, check if we have scroll position in history state
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;

      // If this is a popstate navigation, history.state will have the scroll position
      if (isPopNavigation && window.history.state?.scrollPosition !== undefined) {
        // Scroll IMMEDIATELY before first paint
        window.scrollTo(0, window.history.state.scrollPosition);
        isPopNavigation = false;
        lastPathname = pathname;
        return;
      }

      // For normal navigation, scroll to top before first paint
      window.scrollTo(0, 0);
      lastPathname = pathname;
      return;
    }

    // Handle route changes after initial mount
    if (lastPathname !== pathname) {
      // Determine navigation type
      if (isPopNavigation) {
        navigationTypeRef.current = 'pop';
        isPopNavigation = false;

        // For back/forward, try to get position from history state
        if (window.history.state?.scrollPosition !== undefined) {
          window.scrollTo(0, window.history.state.scrollPosition);
          lastPathname = pathname;
          return;
        }
      } else {
        navigationTypeRef.current = 'push';
      }

      // For normal navigation, scroll to top
      window.scrollTo(0, 0);
      lastPathname = pathname;
    }
  }, [pathname]);

  // Continuous scroll position tracking using regular useEffect
  useEffect(() => {
    const handleScroll = () => {
      // Update history state with current scroll position
      const currentScroll = window.scrollY;
      window.history.replaceState(
        {
          ...(window.history.state || {}),
          scrollPosition: currentScroll,
        },
        '',
        window.location.href
      );
    };

    // Debounced scroll listener
    let scrollTimer;
    const debouncedScroll = () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        handleScroll();
      }, 100);
    };

    window.addEventListener('scroll', debouncedScroll);

    // Also track scroll immediately after navigation completes
    const layoutTimer = setTimeout(() => {
      handleScroll();
    }, 0);

    return () => {
      window.removeEventListener('scroll', debouncedScroll);
      clearTimeout(scrollTimer);
      clearTimeout(layoutTimer);
    };
  }, []);
};

export default useScrollRestoration;
