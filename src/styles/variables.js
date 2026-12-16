import { css } from 'styled-components';

const variables = css`
  :root {
    /* Glyphsmith family: the studio (Chapter I). Night surfaces, ash text, bronze temper.
       The theme's variable names are kept so every component re-tempers from here. */
    --dark-navy: #0e1016;
    --navy: #141720;
    --light-navy: #1b1f2a;
    --lightest-navy: #262b38;
    --navy-shadow: rgb(0 0 0 / 0.6);
    --dark-slate: #4a5062;
    --slate: #8a90a0;
    --light-slate: rgb(237 231 218 / 0.78);
    --lightest-slate: #ede7da;
    --white: #ede7da;
    --green: #d08a52;
    --green-tint: rgb(208 138 82 / 0.1);
    --pink: #b98bc6;
    --blue: #8da6db;
    --bronze-line: rgb(208 138 82 / 0.4);
    --hairline: rgb(237 231 218 / 0.08);
    --cold-steel: #3a4050;
    --cut: 12px;

    --font-sans: var(--gs-body, 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif);
    --font-display: var(--gs-display, 'Chakra Petch', system-ui, sans-serif);
    --font-mono: var(--gs-mono, 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace);

    /* Inter and JetBrains Mono run wider than the theme's Calibre / SF Mono: one step tighter */
    --fz-xxs: 12px;
    --fz-xs: 13px;
    --fz-sm: 14px;
    --fz-md: 15px;
    --fz-lg: 16px;
    --fz-xl: 17px;
    --fz-xxl: 19px;
    --fz-heading: 2.3rem;

    --border-radius: 0;
    --nav-height: 100px;
    --nav-scroll-height: 70px;

    --tab-height: 42px;
    --tab-width: 120px;

    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    --glide: cubic-bezier(0.22, 1, 0.36, 1);
    --strike: cubic-bezier(0.2, 0.9, 0.25, 1.3);

    --hamburger-width: 30px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }
`;

export default variables;
