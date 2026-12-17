import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import styled, { ThemeProvider } from 'styled-components';
import { Head, Loader, Nav, Social, Email, Footer } from '@components';
import { IntroContext } from '@hooks';
import { GlobalStyle, theme } from '@styles';

const StyledContent = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  /* behind the intro loader: present in the HTML, held out of sight until the loader lifts */
  &.is-intro {
    visibility: hidden;
  }
`;

// Without JavaScript the loader never lifts: show the page instead.
const NO_SCRIPT_CSS =
  '.loader{display:none!important}.is-intro{visibility:visible!important}body.hidden{overflow:auto!important}';

const Layout = ({ children, location }) => {
  const isHome = location.pathname === '/';
  const [isLoading, setIsLoading] = useState(isHome);
  const intro = isLoading && isHome;

  // Sets target="_blank" rel="noopener noreferrer" on external links
  const handleExternalLinks = () => {
    const allLinks = Array.from(document.querySelectorAll('a'));
    if (allLinks.length > 0) {
      allLinks.forEach(link => {
        if (link.host !== window.location.host) {
          // keep existing rel tokens (rel="me" on the family links), add noopener noreferrer
          const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
          rel.add('noopener');
          rel.add('noreferrer');
          link.setAttribute('rel', [...rel].join(' '));
          link.setAttribute('target', '_blank');
        }
      });
    }
  };

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (location.hash) {
      const id = location.hash.substring(1); // location.hash without the '#'
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView();
          el.focus();
        }
      }, 0);
    }

    handleExternalLinks();
  }, [isLoading]);

  return (
    <>
      <Head />

      <div id="root">
        <ThemeProvider theme={theme}>
          <GlobalStyle />

          <a className="skip-to-content" href="#content">
            Skip to Content
          </a>

          {/* The page is rendered under the intro loader too, so the server HTML carries all of it.
              When the loader finishes, the content remounts (new key) and plays its entrance. */}
          {intro && (
            <>
              <Helmet>
                <noscript>{`<style>${NO_SCRIPT_CSS}</style>`}</noscript>
              </Helmet>
              <Loader finishLoading={() => setIsLoading(false)} />
            </>
          )}

          <IntroContext.Provider value={intro}>
            <StyledContent
              key={intro ? 'intro' : 'page'}
              className={intro ? 'is-intro' : undefined}>
              <Nav isHome={isHome} />
              <Social isHome={isHome} />
              <Email isHome={isHome} />

              <div id="content">
                {children}
                <Footer />
              </div>
            </StyledContent>
          </IntroContext.Provider>
        </ThemeProvider>
      </div>
    </>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  location: PropTypes.object.isRequired,
};

export default Layout;
