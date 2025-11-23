import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface PartnerContextType {
  partnerLocator: string | null;
  setPartnerLocator: (locator: string | null) => void;
}

const PartnerContext = createContext<PartnerContextType | undefined>(undefined);

export const PartnerProvider = ({ children }: { children: ReactNode }) => {
  const [partnerLocator, setPartnerLocator] = useState<string | null>(null);

  useEffect(() => {
    // Get partner_locator from URL query params on mount
    // For hash-based routing, query params are after the hash (e.g., #/?partner_locator=123)
    let urlParams: URLSearchParams;

    if (window.location.hash.includes('?')) {
      // Extract query params from hash for HashRouter
      const queryString = window.location.hash.split('?')[1];
      urlParams = new URLSearchParams(queryString);
    } else {
      // Fallback to regular query params
      urlParams = new URLSearchParams(window.location.search);
    }

    const locator = urlParams.get('partner_locator');

    if (locator) {
      setPartnerLocator(locator);
      // Store in sessionStorage to persist during the session
      sessionStorage.setItem('partner_locator', locator);
      console.log('Partner locator set:', locator);
    } else {
      // Try to get from sessionStorage if not in URL
      const storedLocator = sessionStorage.getItem('partner_locator');
      if (storedLocator) {
        setPartnerLocator(storedLocator);
        console.log('Partner locator restored from session:', storedLocator);
      }
    }
  }, []);

  return (
    <PartnerContext.Provider value={{ partnerLocator, setPartnerLocator }}>
      {children}
    </PartnerContext.Provider>
  );
};

export const usePartner = () => {
  const context = useContext(PartnerContext);
  if (context === undefined) {
    throw new Error('usePartner must be used within a PartnerProvider');
  }
  return context;
};
