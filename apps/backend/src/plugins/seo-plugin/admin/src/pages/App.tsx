import { Page } from '@strapi/strapi/admin';
import { Routes, Route } from 'react-router-dom';

import { HomePage } from './HomePage';
import { GoogleAnalyticsPage } from './GoogleAnallyticsPage';
import { SitemapPage } from './Sitemap';
import { RobotsPage } from './Robots';
import { SeoProvider } from '../components/SeoContext';
import GoogelSearchPreview from './GoogleSearchPreview';

const App = () => {
  return (
    <SeoProvider>
      <Routes>
        <Route path="/" element={<HomePage />}>
          {/* Nested routes for section content */}
          <Route index element={<GoogleAnalyticsPage />} />
          <Route path="google-analytics" element={<GoogleAnalyticsPage />} />
          <Route path="sitemap" element={<SitemapPage />} />
          <Route path="robots" element={<RobotsPage />} />
          <Route path="google-search-preview" element={<GoogelSearchPreview />} />
        </Route>
        <Route path="*" element={<Page.Error />} />
      </Routes>
    </SeoProvider>
  );
};

export { App };
