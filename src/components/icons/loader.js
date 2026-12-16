import React from 'react';

// Loader mark: the bronze stamp-chip outline is drawn, then the "A" is struck into it.
const IconLoader = () => (
  <svg id="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <title>Loader Logo</title>
    <g>
      <path
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="miter"
        d="M 6 6 L 72 6 L 94 28 L 94 94 L 28 94 L 6 72 Z"
      />
      <text
        id="B"
        x="50"
        y="66"
        textAnchor="middle"
        fill="currentColor"
        fontSize="46"
        fontWeight="700"
        fontFamily="'Chakra Petch', system-ui, sans-serif">
        A
      </text>
    </g>
  </svg>
);

export default IconLoader;
