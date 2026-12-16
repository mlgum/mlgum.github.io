/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/browser-apis/
 */

// The kit stylesheet is linked in gatsby-ssr.js. Keep the temper attribute on <html>
// even if a client-side head manager rewrites the element's attributes.
exports.onClientEntry = () => {
  document.documentElement.setAttribute('data-gs-site', 'uber');
};
