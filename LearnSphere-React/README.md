# LearnSphere React

LearnSphere migrated from the vanilla HTML/CSS/JavaScript project into a React app built with Vite. The original project remains in `../LearnSphere/` and is not changed by this app.

## Run locally

1. Install Node.js and npm.
2. In this folder, install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed by Vite.

## Build and checks

```sh
npm run lint
npm test
npm run build
npm run preview
```

The test suite uses Vitest and React Testing Library for course cards, cart state, login validation, protected-route redirects, and course search.

`vercel.json` rewrites app routes to `index.html` for Vercel SPA hosting. The `.env` file sets the app name and the optional public quote endpoint. The home page keeps its original community quote if that endpoint is unavailable.

## Features

- Home, About, Courses, course details, Instructors, Contact, Login, Signup, Cart, Checkout, and My Courses pages.
- Course detail routes use `/courses/:id`; links from the original `course-details.html?id=...` format are redirected.
- Search is debounced; category filters, sorting, and pagination operate on the course catalog.
- Signup and login use the sample seed at `public/data/users.json`, a six-character CAPTCHA, and browser storage.
- Checkout stores enrollments locally. It collects a learner name and email but does not process a payment or contact a server.
- Contact inquiries are saved locally in the current browser. The original contact form had no submission handler.
- The dedicated `/cart` page complements the floating cart widget; the source project had no standalone cart HTML page.

## Existing browser storage keys

- `learnsphere_users`: saved user records used for local login/signup.
- `learnsphere_currentUser`: the signed-in user's profile (without the password).
- `learnsphere-cart`: unique course IDs in the cart.
- `learnsphere-enrollments`: unique purchased or directly enrolled course IDs.
- `learnsphere-theme`: `light` or `dark` theme preference.

The catalog demo also uses `learnsphere-course-overrides` and `learnsphere-hidden-courses` for its local create/update/delete examples. Contact form submissions use `learnsphere-contact-inquiries`.

## Project notes

The legacy course details data and faculty roster use different instructor names for some courses. The migration preserves the source values in their original contexts. The seed account is `sample@learnsphere.edu` with password `LearnSphere123`.

See [CONCEPTS.md](./CONCEPTS.md) for the React and Front End Engineering-II concepts with source paths.
