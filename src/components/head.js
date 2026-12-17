import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import { useLocation } from '@reach/router';
import { useStaticQuery, graphql } from 'gatsby';

// https://www.gatsbyjs.com/docs/add-seo-component/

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

  const seo = {
    title: title || defaultTitle,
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
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={twitterUsername} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />

      <meta name="google-site-verification" content="DCl7VAf9tcz6eD9gb67NfkNnJ1PKRNcg8qQiwpbx9Lk" />
      <link rel="me" href="https://glyphsmith.dev/" />
      <script type="application/ld+json">{`{"@context":"https://schema.org","@type":"Person","@id":"https://glyphsmith.dev/#person","name":"Ann Naser Nabil","url":"https://glyphsmith.dev/","mainEntityOfPage":"https://ubermensch.is-cool.dev/","worksFor":{"@type":"Organization","@id":"https://glyphsmith.dev/#org","name":"Glyphsmith","url":"https://glyphsmith.dev/","sameAs":["https://www.linkedin.com/company/glyphsmith"]},"sameAs":["https://glyphsmith.dev/","https://github.com/nabil0x","https://www.linkedin.com/in/ann-naser-nabil","https://scholar.google.com/citations?user=QtwobpUAAAAJ","https://orcid.org/0009-0006-3561-045X","https://x.com/ann_naser","https://huggingface.co/AnnNaserNabil","https://github.com/ann-naser-nabil","https://www.kaggle.com/annnasernabil","https://ann-naser.medium.com/","https://ann.iam.bd/","https://nabil.iam.bd/","https://nabil.ami.bd/","https://nabil.dev.bd/","https://ubermensch.is-a.dev/","https://ann-naser-nabil.github.io/"]}`}</script>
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
