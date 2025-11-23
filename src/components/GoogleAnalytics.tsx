
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}

const GoogleAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    const trackingId = import.meta.env.VITE_GOOGLE_ANALYTICS_ID;
    if (!trackingId) {
      return;
    }

    // Define gtag and dataLayer
    window.dataLayer = window.dataLayer || [];
    window.gtag = function (...args: unknown[]) {
      window.dataLayer.push(args);
    };

    // Set initial data
    window.gtag('js', new Date());
    window.gtag('config', trackingId);

    // Create and append the script
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
    script.async = true;
    document.head.appendChild(script);

    // Cleanup
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  useEffect(() => {
    const trackingId = import.meta.env.VITE_GOOGLE_ANALYTICS_ID;
    if (!trackingId) {
      return;
    }

    if (typeof window.gtag === 'function') {
      window.gtag('config', trackingId, {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);

  return null;
};

export default GoogleAnalytics;
