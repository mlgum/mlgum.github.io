import React, { useEffect, useRef } from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import styled, { css } from 'styled-components';

// The studio's signature device (spec 6.3): bylines struck as bronze hallmarks on a brushed-steel
// bar, one per job entry in the order of the Experience tabs. Data comes only from content/jobs.

// Short struck codes for the outlets; anything unlisted falls back to its first word, uppercased.
const CODES = {
  'Prothom Alo': 'PROTHOM ALO',
  'Somikoron AI': 'SOMIKORON',
  'AI & ML Professional Community, Bangladesh': 'AIML BD',
  'GitHub / Self-Initiated Projects': 'GITHUB',
  Earki: 'EARKI',
};
const codeOf = company => CODES[company] || company.split(/[\s/,]+/)[0].toUpperCase();

const steel = css`
  background: linear-gradient(180deg, rgb(255 255 255 / 0.07), transparent 30%, rgb(0 0 0 / 0.28)),
    repeating-linear-gradient(90deg, rgb(255 255 255 / 0.022) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #2c3140, var(--lightest-navy) 50%, #1f2330);
  box-shadow: inset 0 1px 0 rgb(237 231 218 / 0.1), 0 18px 40px -24px rgb(0 0 0 / 0.8);
`;
const barCut = css`
  clip-path: polygon(
    14px 0,
    calc(100% - 14px) 0,
    100% 14px,
    100% calc(100% - 14px),
    calc(100% - 14px) 100%,
    14px 100%,
    0 calc(100% - 14px),
    0 14px
  );
`;

const StyledBylines = styled.div`
  margin-top: 72px;

  .bl-kicker {
    margin: 0 0 16px;
    color: var(--slate);
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    line-height: 1.4;
    text-transform: uppercase;
  }

  .bl-list {
    ${({ theme }) => theme.mixins.resetList};
    position: relative;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    padding: 0 16px;

    &:before {
      ${steel};
      ${barCut};
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 88px;
    }

    &.is-done:after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 120px;
      height: 88px;
      background: linear-gradient(90deg, transparent, rgb(255 236 200 / 0.1), transparent);
      pointer-events: none;
      animation: bl-sweep 0.9s var(--glide) forwards;
    }
    &.is-nudge {
      animation: bl-nudge 80ms linear;
    }
  }

  .bl-item {
    position: relative;
    min-width: 0;
  }

  .bl-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    color: inherit;
    text-align: center;

    &:hover,
    &:focus-visible {
      color: inherit;
      outline: 0;
      .bl-code {
        background-color: rgb(208 138 82 / 0.14);
      }
      .bl-role {
        color: var(--green);
      }
    }
    &:focus-visible .bl-mark {
      outline: 2px solid var(--green);
      outline-offset: 4px;
    }
  }

  .bl-slot {
    position: relative;
    display: grid;
    place-items: center;
    width: 100%;
    height: 88px;
  }

  /* the cartouche: a sunk chamfered plate with an engraved code */
  .bl-mark {
    position: relative;
    display: inline-block;
    max-width: 100%;

    &:before,
    &:after {
      ${({ theme }) => theme.mixins.chamferRing('10px', '1.5px')};
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      pointer-events: none;
    }
    &:before {
      z-index: 1;
      background: rgb(0 0 0 / 0.55);
    }
    &:after {
      top: 1px;
      bottom: -1px;
      background: rgb(237 231 218 / 0.12);
    }
  }

  .bl-code {
    ${({ theme }) => theme.mixins.chamfer('10px')};
    display: block;
    padding: 13px 14px 12px;
    background-color: rgb(0 0 0 / 0.2);
    color: var(--green);
    font-family: var(--font-display);
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    line-height: 1;
    white-space: nowrap;
    text-shadow: 0 -1px 0 rgb(0 0 0 / 0.6);
    transition: background-color 0.2s;
  }

  .bl-flash {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 96px;
    height: 96px;
    margin: -48px 0 0 -48px;
    border-radius: 50%;
    background: radial-gradient(circle, rgb(255 210 122 / 0.55), transparent 65%);
    opacity: 0;
    pointer-events: none;
  }

  .bl-cap {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 16px;
    padding: 0 6px;
  }
  .bl-role {
    color: var(--lightest-slate);
    font-family: var(--font-display);
    font-size: 0.86rem;
    font-weight: 600;
    line-height: 1.3;
    transition: color 0.2s;
  }
  .bl-range {
    color: var(--slate);
    font-family: var(--font-mono);
    font-size: 0.62rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    line-height: 1.4;
    text-transform: uppercase;
  }

  /* armed (JS on, motion allowed, strip below the fold at mount): ghost outlines until struck */
  .is-armed .bl-item:not(.is-struck) {
    .bl-mark:before {
      opacity: 0.25;
    }
    .bl-mark:after {
      opacity: 0.4;
    }
    .bl-code {
      background-color: transparent;
      color: transparent;
      text-shadow: none;
    }
  }
  .is-armed .bl-item.is-struck {
    .bl-mark {
      animation: bl-strike 300ms var(--strike) both;
    }
    .bl-flash {
      animation: bl-flash 420ms ease-out both;
    }
  }

  @keyframes bl-strike {
    0% {
      transform: scale(1.22);
      opacity: 0;
    }
    30% {
      transform: scale(0.96);
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
  @keyframes bl-flash {
    0% {
      transform: scale(0.2);
      opacity: 1;
    }
    100% {
      transform: scale(1.6);
      opacity: 0;
    }
  }
  @keyframes bl-nudge {
    50% {
      transform: translateY(1px);
    }
  }
  @keyframes bl-sweep {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(calc(var(--bl-w, 900px) - 120px));
      opacity: 0;
    }
  }

  /* narrower than the bar needs: each mark on its own steel plate, two (or more) per row */
  @media (max-width: 1080px) {
    .bl-list {
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 24px 16px;
      padding: 0;

      &:before,
      &.is-done:after {
        display: none;
      }
    }
    .bl-slot {
      ${steel};
      ${barCut};
      height: 72px;
    }
    .bl-code {
      padding: 11px 10px 10px;
      font-size: 0.82rem;
    }
    .bl-item:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bl-mark,
    .bl-flash,
    .bl-list:after,
    .bl-list {
      animation: none !important;
    }
    .bl-code,
    .bl-role {
      transition: none;
    }
  }
`;

const Bylines = () => {
  const data = useStaticQuery(graphql`
    query {
      bylines: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/jobs/" } }
        sort: { fields: [frontmatter___date], order: DESC }
      ) {
        edges {
          node {
            frontmatter {
              title
              company
              range
              url
            }
          }
        }
      }
    }
  `);
  const jobs = data.bylines.edges.map(({ node }) => node.frontmatter);
  const listRef = useRef(null);

  // Strike behaviour (forge spec 4.4, 300ms per mark): scroll-mapped, never reversed.
  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof window === 'undefined') {
      return undefined;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vh0 = window.innerHeight;
    // only arm when the strip is still below the viewport at mount; otherwise it is already struck
    if (reduce || list.getBoundingClientRect().top < vh0) {
      return undefined;
    }

    const items = Array.from(list.querySelectorAll('.bl-item'));
    const n = items.length;
    list.classList.add('is-armed');
    list.style.setProperty('--bl-w', `${list.offsetWidth}px`);

    let struck = 0;
    let target = 0;
    let busy = false;
    let raf = 0;
    const timers = [];

    const strikeNext = () => {
      if (struck >= target) {
        busy = false;
        return;
      }
      busy = true;
      items[struck].classList.add('is-struck');
      list.classList.remove('is-nudge');
      void list.offsetWidth; // restart the nudge
      list.classList.add('is-nudge');
      struck += 1;
      if (struck === n) {
        timers.push(setTimeout(() => list.classList.add('is-done'), 300));
      }
      timers.push(setTimeout(strikeNext, 120));
    };

    let onScroll = null;
    const onFrame = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = list.getBoundingClientRect().top;
      let t = 0;
      if (window.matchMedia('(max-width: 1080px)').matches) {
        // grid of single plates: each mark strikes when its own plate rises past 85% of the viewport
        for (let i = 0; i < n && items[i].getBoundingClientRect().top < 0.85 * vh; i += 1) {
          t = i + 1;
        }
      } else {
        // one bar: strikes mapped across half a viewport of scroll (forge spec 4.4)
        const p = Math.min(1, Math.max(0, (0.9 * vh - top) / (0.5 * vh)));
        for (let i = 0; i < n; i += 1) {
          if (p >= (i + 1) / (n + 1)) {
            t = i + 1;
          }
        }
      }
      if (t > target) {
        target = t;
        if (!busy) {
          strikeNext();
        }
      }
      if (target >= n) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    };
    onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(onFrame);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) {
        window.cancelAnimationFrame(raf);
      }
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <StyledBylines>
      <h3 className="bl-kicker" id="bylines-label">
        Bylines
      </h3>
      <ul className="bl-list" ref={listRef} aria-labelledby="bylines-label">
        {jobs.map(({ title, company, range, url }) => {
          const inner = (
            <>
              <span className="bl-slot" aria-hidden="true">
                <span className="bl-flash" />
                <span className="bl-mark">
                  <span className="bl-code">{codeOf(company)}</span>
                </span>
              </span>
              <span className="bl-cap">
                <span className="gs-vh">{company}: </span>
                <span className="bl-role">{title}</span>
                <span className="bl-range">{range}</span>
              </span>
            </>
          );
          return (
            <li className="bl-item" key={company}>
              {url ? (
                <a className="bl-link" href={url}>
                  {inner}
                </a>
              ) : (
                <span className="bl-link">{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
    </StyledBylines>
  );
};

export default Bylines;
