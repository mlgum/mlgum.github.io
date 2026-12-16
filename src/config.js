module.exports = {
  email: 'ann.n.nabil@gmail.com',

  socialMedia: [
    {
      name: 'Glyphsmith',
      url: 'https://glyphsmith.dev/',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/AnnNaserNabil',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/ann_naser_',
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/ann_naser',
    },
    {
      name: 'Linkedin',
      url: 'https://www.linkedin.com/in/ann-naser-nabil',
    },
    {
      name: 'Codepen',
      url: 'https://bit.ly/m/Ubermensch',
    },
  ],

  navLinks: [
    {
      name: 'About',
      url: '/#about',
    },
    {
      name: 'Experience',
      url: '/#jobs',
    },
    {
      name: 'Work',
      url: '/#projects',
    },
    {
      name: 'Contact',
      url: '/#contact',
    },
    {
      name:'Blog',
      url:'http://ubermensch.is-a.dev/blog/'
    },
    {
      name: 'Glyphsmith',
      url: 'https://glyphsmith.dev/',
    },
     {
      name: 'Find Me On',
      url: 'https://bit.ly/m/Ubermensch',
    },
  ],

  
  colors: {
    green: '#64ffda',
    navy: '#0a192f',
    darkNavy: '#020c1b',
  },

  srConfig: (delay = 200, viewFactor = 0.25) => ({
    origin: 'bottom',
    distance: '20px',
    duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};
