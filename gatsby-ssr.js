/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */
const React = require('react');
const { withPrefix } = require('gatsby');

// Glyphsmith family kit (vendored in static/glyphsmith): bronze temper on <html>,
// the shared stylesheet, and the two preloaded faces (Chakra Petch 600, Inter 400).
exports.onRenderBody = ({ setHtmlAttributes, setHeadComponents }) => {
  setHtmlAttributes({ 'data-gs-site': 'uber' });
  setHeadComponents([
    <link
      key="gs-font-chakra"
      rel="preload"
      href={withPrefix('/glyphsmith/fonts/chakra-petch-600.woff2')}
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />,
    <link
      key="gs-font-inter"
      rel="preload"
      href={withPrefix('/glyphsmith/fonts/inter-400.woff2')}
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />,
    <link key="gs-kit" rel="stylesheet" href={withPrefix('/glyphsmith/glyphsmith-family.css')} />,
  ]);
};
