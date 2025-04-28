import type { Core } from '@strapi/strapi';

const service = ({ strapi }: { strapi: Core.Strapi }) => ({
  async getGoogleAnayliticsId() {
    return await strapi.entityService.findOne('api::setting.setting', 1, {
      fields: ['google_analytics_id', 'public_folder_location'],
    });
  },
  async generateSiteMap() {
    const [blogs, pages, categories] = await Promise.all([
      strapi.entityService.findMany('api::blog.blog', {
        fields: ['slug'],
      }),
      strapi.entityService.findMany('api::page-slug.page-slug', {
        fields: ['slug'],
      }),
      strapi.entityService.findMany('api::category.category', {
        fields: ['slug'],
      }),
    ]);

    const pagesMap = pages.map((page) => ({
      url: page.slug,
    }));

    const blogsMap = blogs.map((blog) => ({
      url: `/blog/${blog.slug}`,
    }));

    const categoriesMap = categories.map((category) => ({
      url: `/category/${category.slug}`,
    }));

    return [...pagesMap, ...blogsMap, ...categoriesMap];
  },
});

export default service;
