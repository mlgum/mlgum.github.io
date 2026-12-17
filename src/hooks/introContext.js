import { createContext } from 'react';

// True while the home page's intro loader is up. The page content is already rendered underneath
// (so the server HTML carries the full text), but held still: no entrance animations, no scroll
// reveals. When the loader lifts, the content remounts and animates in exactly as before.
const IntroContext = createContext(false);

export default IntroContext;
