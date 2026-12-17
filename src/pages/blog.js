import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout, PageMeta } from '@components';

// /blog/ (spec 6.5): the nav's "05. Blog" target. Only the owner's own words and URLs already on the site.
const PLACES = [
  { href: 'https://nabil.iam.bd/', name: 'nabil.iam.bd', what: 'Blog', code: 'NB', rel: 'me' },
  { href: 'https://www.prothomalo.com/', name: 'Prothom Alo', what: 'Creative Writer', code: 'PA' },
  {
    href: 'https://www.earki.com/ann-naser-nabil',
    name: 'Earki',
    what: 'Satirical Writer & Contributor',
    code: 'EA',
  },
  {
    href: 'https://bit.ly/m/Ubermensch',
    name: 'Find Me On',
    what: 'bit.ly/m/Ubermensch',
    code: 'FM',
  },
];

const StyledWriting = styled.div`
  max-width: 760px;

  .lede {
    margin: 24px 0 0;
    max-width: 36em;
    color: var(--light-slate);
    font-size: var(--fz-xl);
    line-height: 1.7;
  }

  ul {
    ${({ theme }) => theme.mixins.resetList};
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin-top: 72px;

    @media (max-width: 620px) {
      grid-template-columns: 1fr;
    }
  }

  a.gs-plate {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 4px 16px;
    min-height: 44px;
    padding: 24px;

    &:hover,
    &:focus {
      color: var(--lightest-slate);

      .what {
        color: var(--light-slate);
      }
    }
  }
  .gs-stamp {
    grid-row: 1 / span 2;
  }
  .name {
    font-family: var(--font-display);
    font-size: 1.12rem;
    font-weight: 600;
    line-height: 1.3;
    color: var(--lightest-slate);
  }
  .what {
    color: var(--slate);
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    overflow-wrap: anywhere;
  }
`;

const BlogPage = ({ location }) => (
  <Layout location={location}>
    <PageMeta
      title="Writing"
      description="Where Ann Naser Nabil's writing lives: the blog at nabil.iam.bd, creative writing for Prothom Alo and satire for Earki."
      trail={[{ name: 'Writing', path: '/blog/' }]}
    />

    <main>
      <StyledWriting>
        <h1 className="big-heading">Writing</h1>
        <p className="lede">
          Hi, I'm Ann Naser Nabil — a data scientist by training, a writer by passion, and a
          lifelong explorer of ideas that bridge logic and creativity.
        </p>

        <ul aria-label="Where the writing lives">
          {PLACES.map(({ href, name, what, code, rel }) => (
            <li key={href}>
              <a className="gs-plate" href={href} rel={rel}>
                <span className="gs-stamp" aria-hidden="true">
                  {code}
                </span>
                <span className="name">{name}</span>
                <span className="what">{what}</span>
              </a>
            </li>
          ))}
        </ul>
      </StyledWriting>
    </main>
  </Layout>
);

BlogPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default BlogPage;
