import { css } from 'styled-components';

// The S chamfer (top-left and bottom-right cut), shared by plates, buttons and image frames.
const chamfer = (cut = 'var(--cut)') => css`
  clip-path: polygon(
    ${cut} 0,
    100% 0,
    100% calc(100% - ${cut}),
    calc(100% - ${cut}) 100%,
    0 100%,
    0 ${cut}
  );
`;

// A 1px chamfered outline drawn as a ring (clip-path clips borders, so the ring is its own shape).
const chamferRing = (cut = 'var(--cut)', w = '1px') => css`
  clip-path: polygon(
    evenodd,
    ${cut} 0,
    100% 0,
    100% calc(100% - ${cut}),
    calc(100% - ${cut}) 100%,
    0 100%,
    0 ${cut},
    ${cut} 0,
    calc(${cut} + ${w} * 0.41) ${w},
    calc(0px + ${w}) calc(${cut} + ${w} * 0.41),
    calc(0px + ${w}) calc(100% - ${w}),
    calc(100% - ${cut} - ${w} * 0.41) calc(100% - ${w}),
    calc(100% - ${w}) calc(100% - ${cut} - ${w} * 0.41),
    calc(100% - ${w}) ${w},
    calc(${cut} + ${w} * 0.41) ${w}
  );
`;

// Family cold button (.gs-btn--cold) with the bronze hairline: night plate, chamfer, 44px tall.
const coldButton = css`
  ${chamfer()};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  color: var(--lightest-slate);
  background-color: var(--light-navy);
  border: 0;
  border-radius: 0;
  box-shadow: inset 0 0 0 1px var(--bronze-line);
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1;
  text-decoration: none;
  transition: background-color 0.2s, box-shadow 0.2s, color 0.2s;

  &:hover,
  &:focus-visible {
    outline: none;
    color: var(--lightest-slate);
    background-color: var(--lightest-navy);
    box-shadow: inset 0 0 0 1px var(--green), inset 0 0 0 2px var(--green-tint);
  }
  &:focus-visible {
    box-shadow: inset 0 0 0 2px var(--green);
  }
  &:after {
    display: none !important;
  }
`;

const button = css`
  ${coldButton};
  font-size: 0.82rem;
  padding: 0 1.75rem;
`;

const mixins = {
  flexCenter: css`
    display: flex;
    justify-content: center;
    align-items: center;
  `,

  flexBetween: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,

  link: css`
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    color: inherit;
    position: relative;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--green);
      outline: 0;
    }
  `,

  inlineLink: css`
    display: inline-block;
    position: relative;
    color: var(--green);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--green);
      outline: 0;
      &:after {
        width: 100%;
      }
      & > * {
        color: var(--green) !important;
        transition: var(--transition);
      }
    }
    &:after {
      content: '';
      display: block;
      width: 0;
      height: 1px;
      position: relative;
      bottom: 0.2em;
      background-color: var(--green);
      opacity: 0.6;
      @media (prefers-reduced-motion: no-preference) {
        transition: var(--transition);
      }
    }
  `,

  button,

  chamfer,

  chamferRing,

  coldButton,

  plate: css`
    ${chamfer()};
    background-color: var(--light-navy);
    box-shadow: inset 0 0 0 1px var(--hairline);
  `,

  diamond: css`
    content: '';
    position: absolute;
    width: 6px;
    height: 6px;
    background: var(--green);
    transform: rotate(45deg);
  `,

  smallButton: css`
    ${coldButton};
    padding: 0 1rem;
    font-size: 0.72rem;
  `,

  bigButton: css`
    ${coldButton};
    min-height: 52px;
    padding: 0 1.75rem;
    font-size: 0.82rem;
  `,

  boxShadow: css`
    box-shadow: 0 10px 30px -15px var(--navy-shadow);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      box-shadow: 0 20px 30px -15px var(--navy-shadow);
    }
  `,

  fancyList: css`
    padding: 0;
    margin: 0;
    list-style: none;
    font-size: var(--fz-lg);
    li {
      position: relative;
      padding-left: 30px;
      margin-bottom: 10px;
      &:before {
        content: '';
        position: absolute;
        left: 4px;
        top: 0.62em;
        width: 6px;
        height: 6px;
        background: var(--green);
        transform: rotate(45deg);
      }
    }
  `,

  resetList: css`
    list-style: none;
    padding: 0;
    margin: 0;
  `,
};

export default mixins;
