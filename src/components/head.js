import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import { useLocation } from '@reach/router';
import { useStaticQuery, graphql } from 'gatsby';

// https://www.gatsbyjs.com/docs/add-seo-component/

const HOME_TITLE = 'Ann Naser Nabil: Writer, Researcher and AI Systems Builder';
const PERSON = 'https://glyphsmith.dev/#person';

// Home only: the site and the profile page, both pointing at the one Person (defined below and on
// glyphsmith.dev). Ids use the canonical host, so the mirror describes the same site.
const homeGraph = (canonicalUrl, description) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${canonicalUrl}/#website`,
      url: `${canonicalUrl}/`,
      name: 'Ann Naser Nabil · The newsroom',
      alternateName: 'ubermensch',
      description,
      inLanguage: 'en',
      author: { '@id': PERSON },
      publisher: { '@id': PERSON },
      isPartOf: {
        '@type': 'WebSite',
        '@id': 'https://glyphsmith.dev/#website',
        url: 'https://glyphsmith.dev/',
        name: 'Glyphsmith',
      },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${canonicalUrl}/#profilepage`,
      url: `${canonicalUrl}/`,
      name: HOME_TITLE,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': `${canonicalUrl}/#website` },
      mainEntity: { '@id': PERSON },
      about: { '@id': PERSON },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${canonicalUrl}/og-newsroom.png`,
        width: 1200,
        height: 630,
      },
    },
  ],
});

const Head = ({ title, description, image }) => {
  const { pathname } = useLocation();

  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            defaultTitle: title
            defaultDescription: description
            siteUrl
            canonicalUrl
            defaultImage: image
            twitterUsername
          }
        }
      }
    `,
  );

  const {
    defaultTitle,
    defaultDescription,
    siteUrl,
    canonicalUrl,
    defaultImage,
    twitterUsername,
  } = site.siteMetadata;

  const isHome = pathname === '/';
  const seo = {
    title: title || (isHome ? HOME_TITLE : defaultTitle),
    description: description || defaultDescription,
    image: `${siteUrl}${image || defaultImage}`,
    url: `${siteUrl}${pathname}`,
    canonical: `${canonicalUrl}${pathname.endsWith('/') ? pathname : `${pathname}/`}`,
  };

  return (
    <Helmet title={title} defaultTitle={seo.title} titleTemplate={`%s | ${defaultTitle}`}>
      <html lang="en" />

      <link rel="canonical" href={seo.canonical} />
      <meta name="description" content={seo.description} />
      <meta name="image" content={seo.image} />

      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Ann Naser Nabil · Chapter I, the newsroom · ubermensch.is-a.dev"
      />
      <meta property="og:site_name" content="Ann Naser Nabil · The newsroom" />
      <meta property="og:url" content={seo.canonical} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={twitterUsername} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      <link rel="alternate" type="text/plain" title="llms.txt" href={`${canonicalUrl}/llms.txt`} />

      <meta name="google-site-verification" content="DCl7VAf9tcz6eD9gb67NfkNnJ1PKRNcg8qQiwpbx9Lk" />
      <link rel="me" href="https://glyphsmith.dev/" />
      <script type="application/ld+json">{`{"@context":"https://schema.org","@type":"Person","@id":"https://glyphsmith.dev/#person","name":"Ann Naser Nabil","url":"https://glyphsmith.dev/","mainEntityOfPage":"https://ubermensch.is-cool.dev/","worksFor":{"@type":"Organization","@id":"https://glyphsmith.dev/#org","name":"Glyphsmith","url":"https://glyphsmith.dev/","sameAs":["https://www.linkedin.com/company/glyphsmith"]},"sameAs":["https://glyphsmith.dev/","https://github.com/nabil0x","https://www.linkedin.com/in/ann-naser-nabil","https://scholar.google.com/citations?user=QtwobpUAAAAJ","https://orcid.org/0009-0006-3561-045X","https://www.wikidata.org/wiki/Q142707473","https://x.com/ann_naser","https://huggingface.co/AnnNaserNabil","https://github.com/ann-naser-nabil","https://www.kaggle.com/annnasernabil","https://ann-naser.medium.com/","https://ann.iam.bd/","https://nabil.iam.bd/","https://nabil.ami.bd/","https://nabil.dev.bd/","https://ubermensch.is-a.dev/","https://ann-naser-nabil.github.io/"]}`}</script>
      {isHome && (
        <script type="application/ld+json">
          {JSON.stringify(homeGraph(canonicalUrl, seo.description))}
        </script>
      )}
    </Helmet>
  );
};

export default Head;

Head.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  image: PropTypes.string,
};

Head.defaultProps = {
  title: null,
  description: null,
  image: null,
};
