import snakeImage from '../assets/snake.png';
import tanksImage from '../assets/tanks.png';
import tetrisImage from '../assets/tetris.png';
import zombieImage from '../assets/zombieGame.png';
import {
  collectibleCatalogTesting,
  householdManagerTesting,
  photoSwiperTesting,
  posterWallsTesting,
} from './androidTestingLinks.js';
import type { Project } from './Project.js';

export const GITHUB_URL = 'https://github.com/CrispyCabot';

export const liveApps: Project[] = [
  {
    name: 'Calorie Counter',
    summary:
      'A private tracker of calories and protein per day, with targets from your goal that adjust for yesterday and for what your Garmin says you burned, saved meals with sides, meal prep logged by the bowl, and a connector so Claude can estimate a photo of a meal and log it. Invite only, so this opens a demo.',
    stack: ['React', 'Hono', 'DynamoDB', 'Lambda', 'Cognito', 'Capacitor', 'MCP'],
    demoPath: '/projects/calorie-counter',
  },
  {
    name: 'Guitar Tuner',
    summary:
      'A simple chromatic guitar tuner for Android. Play a string and it shows the closest string, how many cents sharp or flat it is and which way to turn the peg, in standard, drop D, half step down, open G, DADGAD or tunings you add and name yourself. The microphone is analyzed on the phone and nothing is recorded.',
    stack: ['React', 'Capacitor', 'Android', 'Web Audio'],
    sourceUrl: `${GITHUB_URL}/guitar-tuner`,
  },
  {
    name: 'Collectible Catalog',
    summary:
      'Catalog anything you collect, from dolls and bobbleheads to cards and guitars. Mark what you own and what you are hunting for, add your own fields, theme each collection, share it publicly, and fill a collection from a lookup such as every Monster High doll ever released.',
    stack: ['React', 'Hono', 'DynamoDB', 'Lambda', 'Cognito', 'CDK'],
    liveUrl: 'https://collectible-catalog.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/collectible-catalog`,
    androidTesting: collectibleCatalogTesting,
  },
  {
    name: 'Household Manager',
    summary:
      'A shared home base for a household: recurring tasks with reminders, shopping and checklist boards, shared notes and links, and a family calendar. Everyone in the household can see and edit it, on the web or in the Android app.',
    stack: ['React', 'Hono', 'DynamoDB', 'Lambda', 'Cognito', 'CDK'],
    liveUrl: 'https://household-manager.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/household-manager`,
    androidTesting: householdManagerTesting,
  },
  {
    name: 'Poster Walls Editor',
    summary:
      'Plan a gallery wall before putting holes in it. Enter the wall, mark the doors, windows and outlets, then arrange framed posters to scale and print a sheet showing where each nail goes.',
    stack: ['React', 'Hono', 'DynamoDB', 'Lambda', 'Cognito', 'CDK'],
    liveUrl: 'https://poster-editor.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/poster-walls-editor`,
    androidTesting: posterWallsTesting,
  },
  {
    name: 'Open World Baseball Sim',
    summary:
      'A third-person 3D city to walk and drive around, with a ballpark where you pay for batting practice or buy the park. Hitting runs on real physics, with pitch types and a difficulty from 1 to 100. Optional accounts keep several save profiles, and there is an Android app and a Claude connector.',
    stack: ['React', 'Three.js', 'Hono', 'DynamoDB', 'Lambda', 'Cognito', 'CDK'],
    liveUrl: 'https://open-world-baseball-sim.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/open-world-baseball-sim`,
  },
  {
    name: 'Photo Swiper',
    summary:
      'Sort a Google Photos library like a dating app: swipe through batches from oldest to newest to keep or delete, comparing near-identical shots side by side. Batches download for offline use, pick up where you left off, and end with a list of what to delete.',
    stack: ['React', 'Hono', 'DynamoDB', 'Lambda', 'Cognito', 'CDK'],
    liveUrl: 'https://photo-swiper.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/photo-swiper`,
    androidTesting: photoSwiperTesting,
  },
  {
    name: 'Servers for Minecraft',
    summary:
      'Host Minecraft Java servers that sleep when nobody is playing and start up when someone tries to join, so they only cost money while in use. Supports Paper, Fabric, Forge and NeoForge with Modrinth mods, uploaded mods and whole modpacks, with backups on every stop.',
    stack: ['React', 'Hono', 'ECS Fargate', 'EFS', 'Route 53', 'Lambda', 'Cognito', 'CDK'],
    liveUrl: 'https://minecraft.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/minecraft-servers`,
  },
  {
    name: 'AI Playground',
    summary:
      'A home for small browser experiments. Its first one, City Walk, grew into Open World Baseball Sim and moved to its own site.',
    stack: ['React', 'CloudFront', 'CDK'],
    liveUrl: 'https://ai-playground.chrisbridewell.dev',
    sourceUrl: `${GITHUB_URL}/ai-playground`,
  },
];

export const earlierProjects: Project[] = [
  {
    name: 'Zombie Survival',
    summary:
      'A 2D survival game built with Python and pygame. Waves of zombies with random behavior, and a shop between waves for buying new weapons.',
    stack: ['Python', 'pygame'],
    sourceUrl: `${GITHUB_URL}/ZombieSurvival`,
    image: zombieImage,
    imageAlt: 'Zombie Survival title screen',
  },
  {
    name: 'Tetris',
    summary:
      'The classic game, rebuilt from scratch, plus a mode with random shapes and fast changing colors.',
    stack: ['Python', 'pygame'],
    sourceUrl: `${GITHUB_URL}/Tetris`,
    image: tetrisImage,
    imageAlt: 'Tetris game board',
  },
  {
    name: 'Tanks',
    summary:
      'A battle arena for a high school programming class. I wrote the game, each classmate wrote the logic for their own tank, and then they all fought it out.',
    stack: ['Python', 'pygame'],
    sourceUrl: `${GITHUB_URL}/Tanks`,
    image: tanksImage,
    imageAlt: 'Tanks battling in the arena',
  },
  {
    name: 'Snake Royale',
    summary:
      'The same idea as Tanks, for snake. Everyone wrote their own snake, and the game could run as many as 150 of them against each other at once.',
    stack: ['Python', 'pygame'],
    sourceUrl: `${GITHUB_URL}/SnakeRoyale`,
    image: snakeImage,
    imageAlt: 'Many snakes competing on one board',
  },
];
