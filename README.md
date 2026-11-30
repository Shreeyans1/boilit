# BoilIt

BoilIt is a meal planning web app that helps Purdue students decide what to eat at dining courts based on their daily calorie goals, dietary preferences, and allergies.

## Project goal

As a college student, I realized that figuring out what to eat at dining courts while trying to meet a daily calorie goal can be pretty time-consuming. Going through different menus and checking food options for every meal isn't always convenient.

I created BoilIt to make this process a little easier. The app uses live Purdue dining court menus to suggest meals based on the user's preferences. Users can choose what they want to eat, log their meals throughout the day, and keep track of their nutritional intake.

## Features

- Set a daily calorie goal.
- Choose a dining court and date.
- Fetch live menus from the Purdue HFS API.
- Filter food options based on vegetarian or vegan preferences.
- Flag potential allergens based on user input.
- Generate multiple meal suggestions for breakfast, lunch, and dinner.
- Log, skip, or edit meals throughout the day.
- Track daily calorie, protein, carbohydrate, and fat intake.
- Receive in-app notifications when completing certain actions.
- View a daily summary after completing or skipping all three meals.

## Original MVP

The initial version of BoilIt was much simpler. My goal was to get the basic idea working before adding more features.

- Accept a daily calorie target.
- Read food items from a locally saved menu file.
- Use estimated nutritional values for food items.
- Generate and display meal suggestions.

Since then, I have replaced the local menu files with live API fetching and added more personalized recommendations and meal tracking features.

## Tech stack

- JavaScript, HTML, and CSS
- React
- Tailwind CSS
- Vite and npm
- Purdue HFS API
- Git and GitHub

## Running the project locally

Make sure Node.js and npm are installed.

Install the dependencies:

`npm install`

Start the development server:

`npm run dev`

Open the local URL displayed in the terminal.

## Current limitations

- Nutritional values are estimates and may differ from actual serving sizes.
- Allergen warnings depend on the information provided by the dining court menus.
- Meal progress and preferences currently reset when the page is refreshed.
- The app does not have user accounts yet.

## Future plans

Some features I would like to work on in the future are:

- User accounts and saved preferences.
- Meal history and long-term nutrition tracking.
- More accurate nutritional information.
- Personalized meal reminders.
- Carrying unused calorie goals over to the next day.
- More advanced meal recommendations based on individual nutritional goals.

## System diagram

<!-- Keep the existing system diagram here -->

## Video walkthrough

[Watch the BoilIt project walkthrough](https://youtu.be/CTw3sCAQUlA)

## Author

Shreeyans Sharma

Purdue University — CS 19300 Final Project