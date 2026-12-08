module.exports = {
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.swanandwagh.me'
  ).replace(/^https:\/\/swanandwagh\.me(?=\/|$)/, 'https://www.swanandwagh.me'),
  generateRobotsTxt: true,
  generateIndexSitemap: false,
};
