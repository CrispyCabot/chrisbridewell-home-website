import type { AndroidTesting } from './AndroidTesting.js';

// A link stays hidden until its URL is filled in.
const TESTER_GROUP_URL = 'https://groups.google.com/g/chris-bridewell-app-testers';

export const householdManagerTesting: AndroidTesting = {
  testerGroupUrl: TESTER_GROUP_URL,
  optInUrl: 'https://play.google.com/apps/testing/dev.chrisbridewell.householdmanager',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.chrisbridewell.householdmanager',
};

export const collectibleCatalogTesting: AndroidTesting = {
  testerGroupUrl: TESTER_GROUP_URL,
  optInUrl: 'https://play.google.com/apps/testing/dev.chrisbridewell.collectiblecatalog',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.chrisbridewell.collectiblecatalog',
};

export const photoSwiperTesting: AndroidTesting = {
  testerGroupUrl: TESTER_GROUP_URL,
  optInUrl: 'https://play.google.com/apps/testing/dev.chrisbridewell.photoswiper',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.chrisbridewell.photoswiper',
};

export const posterWallsTesting: AndroidTesting = {
  testerGroupUrl: TESTER_GROUP_URL,
  optInUrl: 'https://play.google.com/apps/testing/dev.chrisbridewell.posterwallseditor',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.chrisbridewell.posterwallseditor',
};
