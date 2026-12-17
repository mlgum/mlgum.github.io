import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';
import { CHAPTER } from '../../data/family';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
  min-height: 100vh;
  height: auto;
  padding: var(--nav-height) 0 48px;

  /* the greeting looks like the old h1; the name is the page's one h1 */
  .hero-hi {
    margin: 0 0 16px 2px;
    line-height: 1.1;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 500;
  }

  /* Chapter I opening line (N.2): under "Hi, i am", above the name */
  .gs-opening {
    margin: 0 0 24px 2px;
    max-width: 34em;
    font-size: 1rem;
  }
  .gs-opening__mark b {
    font-weight: 500;
    color: var(--green);
  }

  h1.big-heading {
    font-size: clamp(2.6rem, 1.2rem + 4.6vw, 4.4rem);
    letter-spacing: -0.01em;
  }
  h3 {
    margin-top: 8px;
    color: var(--slate);
    font-size: clamp(2rem, 1rem + 3.4vw, 3.4rem);
    line-height: 1;
  }

  p {
    margin: 24px 0 0;
    max-width: 540px;
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 48px;
  }
`;

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const one = (
    <>
      <div className="hero-hi">Hi, i am</div>
      <p className="gs-opening">
        <span className="gs-opening__mark">
          <b>Chapter {CHAPTER.numeral}</b> · {CHAPTER.chapterTitle}
        </span>
        {CHAPTER.opening}
      </p>
    </>
  );
  const two = <h1 className="big-heading">Ann Naser Nabil</h1>;
  const three = <h3 className="big-heading">Researcher and AI systems builder</h3>;
  const four = (
    <>
      <p>
        Hi, I’m a data scientist, writer, and creative thinker based in Dhaka, Bangladesh. I’m
        completing an MSc in Economics at Jahangirnagar University and I’m lead technical architect
        at Doshomik IELTS. With a strong background in economics and machine learning, I specialize
        in turning data into meaningful insights and building smart, practical solutions. Beyond
        data, I write, paint, and explore the intersections of technology, psychology, and
        storytelling. Whether it’s coding a model, crafting a compelling story, or sketching an idea
        — I’m driven by curiosity and a love for learning.
      </p>
      <p>
        Today my research and engineering live at{' '}
        <a className="inline-link" href="https://glyphsmith.dev/" rel="me">
          Glyphsmith
        </a>
        , my independent practice.
      </p>
    </>
  );
  const five = (
    <a className="email-link" href="https://bit.ly/m/Ubermensch" target="_blank" rel="noreferrer">
      Check out my pages!
    </a>
  );

  const items = [one, two, three, four, five];

  return (
    <StyledHeroSection>
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                <div style={{ transitionDelay: `${i + 1}00ms` }}>{item}</div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
