# Random Jokes App

A random jokes browsing app provides calm, warm, internet humor curated for late-night scrolling

## API

This project uses the FreeAPI jokes endpoint:

`https://api.freeapi.app/api/v1/public/randomjokes`

The request is made through Axios in:

`src/services/api/joke.api.ts`

The API base URL is read from:

`VITE_BASE_URL`

## Setup

1. Install dependencies:

```bash
bun install
```

2. Make sure the API base URL is set in `.env`:

```bash
cp .env.example .env
```

3. Add the API URL:

```env
VITE_BASE_URL=https://api.freeapi.app/api/v1/public/randomjokes
```

4. Start the development server:

```bash
bun run dev
```

## Scripts

- `bun run dev` - start the Vite development server
- `bun run build` - build the app for production
- `bun run lint` - run ESLint checks
- `bun run preview` - preview the production build locally

## Stack

- React 19
- TypeScript
- Vite
- Axios
- Tailwind CSS

## Project Structure

- `src/components` - reusable UI components such as joke cards, loaders, toast notifications, and error screens
- `src/services/api` - API request logic using Axios
- `src/types` - TypeScript interfaces for jokes and API responses
- `src/App.tsx` - main application logic, pagination, and data fetching
- `src/main.tsx` - application entry point
- `src/index.css` - global styles and Tailwind setup
