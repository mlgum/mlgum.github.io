import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import { useStaticQuery, graphql } from 'gatsby';

// Per-page title, description and BreadcrumbList. Head (in Layout) holds the site-wide tags;
// react-helmet lets these later, page-level tags replace its defaults.
const PageMeta = ({ title, description, trail }) => {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          canonicalUrl
        }
      }
    }
  `);
  const { canonicalUrl } = site.siteMetadata;
  const full = `${title} | ${site.siteMetadata.title}`;
  const abs = path => `${canonicalUrl}${path.endsWith('/') ? path : `${path}/`}`;

  const crumbs = trail && [{ name: 'Home', path: '/' }, ...trail];
  const breadcrumb = crumbs && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };

  return (
    <Helmet title={title}>
      <meta property="og:title" content={full} />
      <meta name="twitter:title" content={full} />
      {description && <meta name="description" content={description} />}
      {description && <meta property="og:description" content={description} />}
      {description && <meta name="twitter:description" content={description} />}
      {breadcrumb && <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>}
    </Helmet>
  );
};

PageMeta.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  trail: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string, path: PropTypes.string })),
};

export default PageMeta;
