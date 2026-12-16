import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';
import Bylines from '../bylines';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(140px, 200px));
    grid-gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        ${({ theme }) => theme.mixins.diamond};
        left: 3px;
        top: 0.55em;
      }
    }
  }
`;
// Portrait: grayscale with a 25% bronze multiply, chamfered, with an offset bronze hairline frame.
const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 48px auto 0;
    width: 70%;
  }

  .wrapper {
    display: block;
    position: relative;
    width: 100%;
    transition: transform 0.25s var(--glide);

    &:hover,
    &:focus {
      outline: 0;
      transform: translate(-4px, -4px);

      &:after {
        transform: translate(8px, 8px);
      }

      .img {
        filter: grayscale(0%) contrast(1);
      }
      .tint {
        opacity: 0;
      }
    }

    .frame {
      ${({ theme }) => theme.mixins.chamfer()};
      position: relative;
      background-color: var(--light-navy);
    }

    .img {
      position: relative;
      filter: grayscale(100%) contrast(1.05);
      transition: filter 0.25s var(--glide);
    }

    .tint {
      position: absolute;
      inset: 0;
      z-index: 2;
      background-color: var(--green);
      mix-blend-mode: multiply;
      opacity: 0.25;
      pointer-events: none;
      transition: opacity 0.25s var(--glide);
    }

    &:after {
      ${({ theme }) => theme.mixins.chamferRing()};
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      top: 14px;
      left: 14px;
      z-index: -1;
      background-color: var(--green);
      opacity: 0.7;
      transition: transform 0.25s var(--glide);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .wrapper,
    .wrapper:after,
    .img,
    .tint {
      transition: none;
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const skills = ['Python', 'Machine Learning', 'Ai Agent', 'Linux', 'Node.js', 'Deep Learning'];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              Hi, I'm Ann Naser Nabil — a data scientist by training, a writer by passion, and a
              lifelong explorer of ideas that bridge logic and creativity. With a background in
              economics, I specialize in making sense of complex data to tell meaningful stories —
              whether through models, visuals, code, or words.
            </p>

            <p>
              Right now I'm completing an MSc in Economics at Jahangirnagar University. I'm lead
              technical architect at Doshomik IELTS, an AI engineer at B2G Soft, Research Operation
              Lead at ResearchDen, where I work on Bangla NLP, and Lead Researcher at LILA Lab.
            </p>

            <p>
              I've worked across industries, from building AI agents and ML models to writing for
              national satire platforms and translating open-source software into Bengali. I'm
              equally comfortable building a machine learning pipeline as I am crafting a compelling
              narrative. This mix of analytics and artistry defines my approach to work and life.
            </p>

            <p>
              I believe in the power of simplicity, systems, and self-awareness. When I'm not coding
              or writing, you'll find me sketching, meditating, or working on a self-help video for
              my YouTube channel. My goal? To create things that make people's lives better —
              smarter tools, clearer stories, and ideas that move us forward.
            </p>

            <p>Let's connect if you're building something meaningful.</p>

            <p>Technologies I work with:</p>
          </div>

          <ul className="skills-list">
            {skills && skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <div className="frame">
              <StaticImage
                className="img"
                src="../../images/me.png"
                width={500}
                quality={95}
                formats={['AUTO', 'WEBP', 'AVIF']}
                alt="Headshot"
              />
              <span className="tint" aria-hidden="true" />
            </div>
          </div>
        </StyledPic>
      </div>

      <Bylines />
    </StyledAboutSection>
  );
};

export default About;
