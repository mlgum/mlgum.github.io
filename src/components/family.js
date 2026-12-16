import React from 'react';
import PropTypes from 'prop-types';
import IconGlyph from '@components/icons/glyph';
import { FAMILY, CHAPTER, PREV, NEXT, IS_MIRROR, onNight, chapterWord } from '../data/family';

// Glyphsmith family components (kit markup ported to JSX; class names and aria identical to
// docs/family-kit/snippets/uber.html so glyphsmith-family.css styles them the same on every site).

const firstSentence = e => e.openingFirst || e.opening;

/** N.3.3 chapter handoff: previous and next chapter plates, directly above the footer. */
export const ChapterHandoff = () => (
  <nav className="gs-chapters" aria-label="Chapters of the story">
    {PREV ? (
      <a
        className="gs-plate gs-chapters__prev"
        href={PREV.url}
        rel="me"
        style={{ '--gs-c': onNight(PREV) }}>
        <span className="gs-chapters__mark">
          <span className="gs-chapters__arrow" aria-hidden="true">
            ←
          </span>{' '}
          <span className="gs-vh">Previous: </span>
          <b>Chapter {PREV.numeral}</b> · {PREV.chapterTitle}
        </span>
        <span className="gs-chapters__domain">{PREV.domain}</span>
        <span className="gs-chapters__line">{firstSentence(PREV)}</span>
      </a>
    ) : (
      <div className="gs-plate gs-chapters__prev is-start">
        <span className="gs-chapters__mark">This is the first chapter</span>
      </div>
    )}
    <a
      className="gs-plate gs-chapters__next"
      href={NEXT.url}
      rel="me"
      style={{ '--gs-c': onNight(NEXT) }}>
      <span className="gs-chapters__mark">
        <span className="gs-vh">Next: </span>
        <b>Chapter {NEXT.numeral}</b> · {NEXT.chapterTitle}{' '}
        <span className="gs-chapters__arrow" aria-hidden="true">
          →
        </span>
      </span>
      <span className="gs-chapters__domain">{NEXT.domain}</span>
      <span className="gs-chapters__line">{firstSentence(NEXT)}</span>
    </a>
  </nav>
);

/** N.3.4 story map: seven stations in story order; this chapter is "you are here", unlinked. */
export const StoryMap = () => (
  <div className="gs-map">
    <h2 className="gs-map__h">The story so far</h2>
    <ol className="gs-map__list" aria-label="The story so far">
      {FAMILY.map(e => {
        const pos = e.chapter - CHAPTER.chapter;
        const heat = pos < 0 ? 'is-forged' : pos === 0 ? 'is-heating' : 'is-cold';
        const word = chapterWord(e.chapter);
        const title = e.chapterTitle.toLowerCase();
        const marker = e.hub ? (
          <IconGlyph className="gs-map__s" />
        ) : (
          <span className={`gs-heat ${heat}`} aria-hidden="true" />
        );

        if (pos === 0) {
          const here = IS_MIRROR ? 'you are here (mirror)' : 'you are here';
          return (
            <li key={e.domain} className={`gs-map__st ${heat}`} style={{ '--gs-c': onNight(e) }}>
              <span aria-current="page">
                {marker}
                <span className="gs-map__n" aria-hidden="true">
                  Ch. {e.numeral}
                </span>
                <span className="gs-map__d" aria-hidden="true">
                  {e.domain}
                </span>
                <span className="gs-map__here" aria-hidden="true">
                  {here}
                </span>
                <span className="gs-vh">{`Chapter ${word}, ${title}, ${e.domain}, ${here}`}</span>
              </span>
            </li>
          );
        }

        return (
          <li key={e.domain} className={`gs-map__st ${heat}`} style={{ '--gs-c': onNight(e) }}>
            <a href={e.url} rel="me">
              {marker}
              <span className="gs-map__n" aria-hidden="true">
                Ch. {e.numeral}
              </span>
              <span className="gs-map__d" aria-hidden="true">
                {e.domain}
              </span>
              <span className="gs-map__t" aria-hidden="true">
                {e.chapterTitle}
              </span>
              <span className="gs-vh">{`Chapter ${word}, ${title}, ${e.domain}`}</span>
            </a>
          </li>
        );
      })}
    </ol>
  </div>
);

/** 1.3d hallmark footer: hub row, story map, heat legend, and the site's own legal/credit line. */
export const FamilyFooter = ({ children, extra }) => (
  <footer className="gs-foot">
    <div className="gs-foot__in">
      <a className="gs-foot__hub" href="https://glyphsmith.dev/" rel="me">
        <IconGlyph />
        <span>
          <span className="gs-foot__kicker">Part of the Glyphsmith family</span>
          <span className="gs-foot__hubline">
            glyphsmith.dev — the research and engineering practice{' '}
            <span className="gs-foot__arrow" aria-hidden="true">
              →
            </span>
          </span>
        </span>
      </a>
      <StoryMap />
      {extra}
      <div className="gs-foot__base">
        <ul className="gs-legend" aria-label="Heat legend">
          <li>
            <span className="gs-heat is-cold" aria-hidden="true" />
            cold
          </li>
          <li>
            <span className="gs-heat is-heating" aria-hidden="true" />
            heating
          </li>
          <li>
            <span className="gs-heat is-forged" aria-hidden="true" />
            forged
          </li>
        </ul>
        {children}
      </div>
    </div>
  </footer>
);

FamilyFooter.propTypes = {
  children: PropTypes.node,
  extra: PropTypes.node,
};
