// Site-wide settings. Edit freely.
export const SITE = {
  name: 'Felix Fabricius',
  description:
    'Felix Fabricius: working on AI safety. Joining MATS in London in January 2027. MSc Statistical Science, University of Oxford.',
  cv: '/cv.pdf',
};

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/felix-fabricius/',
  x: 'https://x.com/felixfabricius',
  github: 'https://github.com/felixfabricius',
  // Split so the address never appears in the HTML as one string.
  email: { user: 'ffabricius03', domain: 'gmail.com' },
};

// Other profiles of yours, used to help search engines connect them to this site.
export const PROFILES = [
  SOCIALS.linkedin,
  SOCIALS.x,
  SOCIALS.github,
  'https://felixfabricius.substack.com',
  'https://www.youtube.com/@FelixFabricius',
];
