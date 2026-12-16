import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
  min-height: 100vh;
  height: 100vh;
  padding: 0;

  @media (max-height: 700px) and (min-width: 700px), (max-width: 360px) {
    height: auto;
    padding-top: var(--nav-height);
  }

  h1 {
    margin: 0 0 30px 4px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 400;

    @media (max-width: 480px) {
      margin: 0 0 20px 2px;
    }
  }
  h2.big-heading {
    font-size: clamp(40px, 8vw, 80px); 
  }
  h3 {
    margin-top: 5px;
    color: var(--slate);
    line-height: 0.9;
  }

  p {
    margin: 20px 0 0;
    max-width: 540px;
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 50px;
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

  const one = <h1>Hi, i am</h1>;
  const two = <h2 className="big-heading">Ann Naser Nabil</h2>;
  const three = <h3 className="big-heading">AI & ML Engineer</h3>;
  const four = (
    <>
      <p>
        Hi, I’m a data scientist, writer, and creative thinker based in Bangladesh. With a strong
        background in economics and machine learning, I specialize in turning data into meaningful
        insights and building smart, practical solutions. Beyond data, I write, paint, and explore
        the intersections of technology, psychology, and storytelling. Whether it’s coding a model,
        crafting a compelling story, or sketching an idea — I’m driven by curiosity and a love for
        learning.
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
    <a
      className="email-link"
      href="https://bit.ly/m/Ubermensch"
      target="_blank"
      rel="noreferrer">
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
