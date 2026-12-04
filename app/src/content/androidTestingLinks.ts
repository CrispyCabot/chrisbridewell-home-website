import type { AndroidTesting } from './AndroidTesting.js';

// A link stays hidden until its URL is filled in.
const TESTER_GROUP_URL = 'https://groups.google.com/g/chris-bridewell-app-testers';

export const householdManagerTesting: AndroidTesting = {
  testerGroupUrl: TESTER_GROUP_URL,
  optInUrl: '',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.chrisbridewell.householdmanager',
};

export const collectibleCatalogTesting: AndroidTesting = {
  testerGroupUrl: TESTER_GROUP_URL,
  optInUrl: '',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.chrisbridewell.collectiblecatalog',
};
