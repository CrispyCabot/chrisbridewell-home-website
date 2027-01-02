import { GITHUB_URL } from '../content/projects.js';
import type { AdminApp } from './AdminApp.js';

export const GOOGLE_ANALYTICS_URL = 'https://analytics.google.com/analytics/web/';

// Order fixes each app's chart colour, so append new apps rather than reordering.
export const adminApps: AdminApp[] = [
  {
    project: 'household-manager',
    name: 'Household Manager',
    liveUrl: 'https://household-manager.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/household-manager`,
  },
  {
    project: 'poster-walls-editor',
    name: 'Poster Walls Editor',
    liveUrl: 'https://poster-editor.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/poster-walls-editor`,
    analyticsUrl: GOOGLE_ANALYTICS_URL,
  },
  {
    project: 'collectible-catalog',
    name: 'Collectible Catalog',
    liveUrl: 'https://collectible-catalog.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/collectible-catalog`,
  },
  {
    project: 'chrisbridewell-home-website',
    name: 'chrisbridewell.dev',
    liveUrl: 'https://chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/chrisbridewell-home-website`,
  },
  {
    project: 'chrisbridewell-infrastructure',
    name: 'Core infrastructure',
    sourceUrl: `${GITHUB_URL}/chrisbridewell-infrastructure`,
  },
  {
    project: 'photo-swiper',
    name: 'Photo Swiper',
    liveUrl: 'https://photo-swiper.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/photo-swiper`,
  },
  {
    project: 'minecraft-servers',
    name: 'Servers for Minecraft',
    liveUrl: 'https://minecraft.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/minecraft-servers`,
  },
  {
    project: 'calorie-counter',
    name: 'Calorie Counter',
    liveUrl: 'https://calorie-counter.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/calorie-counter`,
  },
];

export const UNTAGGED = '';

export function appName(project: string): string {
  if (project === UNTAGGED) return 'Untagged';
  return adminApps.find((a) => a.project === project)?.name ?? project;
}

export function appColor(project: string, allProjects: string[]): string {
  if (project === UNTAGGED) return 'var(--series-untagged)';
  const known = adminApps.findIndex((a) => a.project === project);
  const unknown = allProjects.filter((p) => p !== UNTAGGED && !adminApps.some((a) => a.project === p));
  const slot = known >= 0 ? known : adminApps.length + unknown.indexOf(project);
  return `var(--series-${(slot % 6) + 1})`;
}
