import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Icon } from '@components/icons';
import { socialMedia } from '@config';
import { ChapterHandoff, FamilyFooter } from './family';

// The family hallmark footer (.gs-foot) replaces the theme footer; the theme's other-sites
// links now live in the story map. Width follows the theme's content column.
const StyledFooter = styled.div`
  --gs-foot-max: 1000px;
  position: relative;
  z-index: 11;

  .gs-chapters {
    padding: 48px 25px;
  }
  .gs-foot__in {
    padding: 32px 25px;
  }

  /* the theme's global a { display: inline-block } and h2 colour must not leak into the kit */
  .gs-foot__hub,
  .gs-chapters > a {
    display: flex;
  }
  .gs-foot a:hover,
  .gs-foot a:focus,
  .gs-chapters a:hover,
  .gs-chapters a:focus {
    color: inherit;
  }
  .gs-map__h {
    color: var(--gs-steel);
  }
`;

const StyledSocialLinks = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    width: 100%;
    color: var(--slate);
  }

  ul {
    ${({ theme }) => theme.mixins.flexBetween};
    padding: 0;
    margin: 0;
    list-style: none;

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 44px;
      min-height: 44px;
      color: var(--slate);
      svg {
        width: 20px;
        height: 20px;
      }
      &:hover,
      &:focus-visible {
        color: var(--green);
      }
    }
  }
`;

const StyledCredit = styled.div`
  color: var(--light-slate);
  font-family: var(--font-mono);
  font-size: var(--fz-xxs);
  line-height: 1.5;
  text-align: right;

  @media (max-width: 620px) {
    text-align: left;
  }

  a {
    display: inline-block;
    padding: 12px 0;
    color: var(--light-slate);
    text-decoration: underline 1px var(--bronze-line);
    text-underline-offset: 0.22em;
    &:hover,
    &:focus-visible {
      color: var(--lightest-slate);
      text-decoration: underline 2px var(--green);
    }
  }

  .github-stats {
    margin-top: 10px;

    & > span {
      display: inline-flex;
      align-items: center;
      margin: 0 7px;
    }
    svg {
      display: inline-block;
      margin-right: 5px;
      width: 14px;
      height: 14px;
    }
  }
`;

const Footer = () => {
  const [githubInfo, setGitHubInfo] = useState({
    stars: null,
    forks: null,
  });

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      return;
    }
    fetch('https://api.github.com/repos/bchiang7/v4')
      .then(response => response.json())
      .then(json => {
        const { stargazers_count, forks_count } = json;
        setGitHubInfo({
          stars: stargazers_count,
          forks: forks_count,
        });
      })
      .catch(e => console.error(e));
  }, []);

  const socialLinks = (
    <StyledSocialLinks>
      <ul aria-label="Find me on">
        {socialMedia &&
          socialMedia.map(({ name, url }, i) => (
            <li key={i}>
              <a href={url} aria-label={name}>
                <Icon name={name} />
              </a>
            </li>
          ))}
      </ul>
    </StyledSocialLinks>
  );

  return (
    <StyledFooter>
      <ChapterHandoff />

      <FamilyFooter extra={socialLinks}>
        <StyledCredit tabindex="-1">
          <a href="https://github.com/bchiang7/v4">
            <div>Designed &amp; Built on the top of Brittany Chiang's work</div>

            {githubInfo.stars && githubInfo.forks && (
              <div className="github-stats">
                <span>
                  <Icon name="Star" />
                  <span>{githubInfo.stars.toLocaleString()}</span>
                </span>
                <span>
                  <Icon name="Fork" />
                  <span>{githubInfo.forks.toLocaleString()}</span>
                </span>
              </div>
            )}
          </a>
        </StyledCredit>
      </FamilyFooter>
    </StyledFooter>
  );
};

Footer.propTypes = {
  githubInfo: PropTypes.object,
};

export default Footer;
