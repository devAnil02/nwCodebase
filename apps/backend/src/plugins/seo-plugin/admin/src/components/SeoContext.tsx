import React, { createContext, useContext, useState, useEffect } from 'react';

const SeoContext = createContext<any>(null); // Context to store SEO data

export const SeoProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState({
    google_analytics_id: '',
    public_folder_location: '',
    backendURL: '',
  });

  const backendURL = (strapi as any).backendURL as string;

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(backendURL + '/api/seo-plugin');
      const jsonData = await response.json();
      setData({
        google_analytics_id: jsonData.google_analytics_id,
        public_folder_location: jsonData.public_folder_location,
        backendURL,
      });
    }

    fetchData();
  }, []);

  return <SeoContext.Provider value={data}>{children}</SeoContext.Provider>;
};

export const useSeoData = () => useContext(SeoContext);
