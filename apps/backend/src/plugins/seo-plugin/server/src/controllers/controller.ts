import type { Core } from '@strapi/strapi';

const controller = ({ strapi }: { strapi: Core.Strapi }) => ({
  async index(ctx) {
    return await strapi.plugin('seo-plugin').service('service').getGoogleAnayliticsId();
  },
  async generateSiteMap(ctx) {
    const siteMaps = await strapi.plugin('seo-plugin').service('service').generateSiteMap();

    const lastMod = new Date().toISOString();

    const sitemap = `
      <?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        ${siteMaps
          .map((blog) => {
            return `
          <url>
              <loc>${process.env.BASE_URL}${blog.url}</loc>
              <lastmod>${lastMod}</lastmod>
              <priority>1.0</priority>
          </url>`;
          })
          .join('')}
      </urlset>
    `;

    ctx.set('Content-Type', 'application/json');
    ctx.body = {
      sitemap,
    };
  },
});

export default controller;
