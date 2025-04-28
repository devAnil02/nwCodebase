export default [
  {
    method: 'GET',
    path: '/',
    // name of the controller file & the method.
    handler: 'controller.index',
    config: {
      policies: [],
    },
  },
  {
    method: 'GET',
    path: '/sitemap',
    handler: 'controller.generateSiteMap',
    config: {
      auth: false,
      policies: [],
    },
  },
];
