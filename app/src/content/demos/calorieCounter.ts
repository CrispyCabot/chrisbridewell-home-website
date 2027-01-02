import css from './calorie-counter/app.css?raw';
import history from './calorie-counter/history.html?raw';
import meals from './calorie-counter/meals.html?raw';
import settings from './calorie-counter/settings.html?raw';
import today from './calorie-counter/today.html?raw';
import weight from './calorie-counter/weight.html?raw';
import type { ProjectDemo } from '../ProjectDemo.js';

export const calorieCounterDemo: ProjectDemo = {
  slug: 'calorie-counter',
  name: 'Calorie Counter',
  intro: [
    'A day by day tracker of calories and protein, and nothing else. It works out a daily target from your age, sex, height, activity and goal, from losing weight fast to building muscle, then adjusts each day for what you ate the day before and for what your Garmin watch says you burned.',
    'Logging is meant to take seconds: recent foods, saved meals with sides you tick on or off, and meals you only partly finish. It also has a connector for AI assistants, so you can send Claude a photo, screenshot or recipe and have it estimate the calories and protein and log them for you.',
  ],
  note: "Calorie Counter is private and invite only, so there is no public link. The screens below are the real app, rendered with sample data.",
  stack: ['React', 'Hono', 'DynamoDB', 'Lambda', 'Cognito', 'Capacitor', 'MCP', 'Garmin Connect', 'CDK'],
  features: [
    {
      title: 'A target that follows the day',
      text: 'The base target comes from the Mifflin-St Jeor formula and your goal. Under or over eating yesterday moves today by up to a set amount, and a hard training day on your Garmin adds the extra calories burned.',
    },
    {
      title: 'A week at a glance',
      text: 'Today and History compare this week with last week: calories against target, average per day, protein, days on target and average Garmin burn.',
    },
    {
      title: 'Saved meals, sides and leftovers',
      text: 'Save a usual order with its sides, then log it in one tap. Ate only 60 percent? The rest waits under "Still to finish" until it reaches 100.',
    },
    {
      title: 'Meal prep by the bowl',
      text: 'Enter a whole batch, such as a 6,000 calorie pot of chili, then log it a portion at a time until it is gone.',
    },
    {
      title: 'Your real maintenance',
      text: 'After three weeks of logging and weigh-ins, the app compares what you ate with how your weight moved and offers a measured maintenance figure in place of the formula.',
    },
    {
      title: 'Claude logs it for you',
      text: 'An MCP server with tools to read the day and log food, saved meals and meal prep portions, so an assistant can do the estimating and the logging.',
    },
    {
      title: 'Web and Android',
      text: 'One account and one set of data on the website and in the Android app, with daily meal reminders on the phone.',
    },
  ],
  screensCss: css,
  screens: [
    { title: 'Today', caption: "Calories and protein against the day's target, the food logged so far, leftovers still to finish and the week compared with last week.", html: today },
    { title: 'History', caption: 'Each week against the one before, and every day with its calories, protein and how far it was from target.', html: history },
    { title: 'Saved meals', caption: 'Usual meals with their sides, ready to log in one tap.', html: meals },
    { title: 'Weight', caption: 'Weigh-ins, the trend, and the maintenance figure measured from your own log.', html: weight },
    { title: 'Settings', caption: 'Targets and carryover, the Garmin connection, the AI assistant connector and the Android download.', html: settings },
  ],
};
