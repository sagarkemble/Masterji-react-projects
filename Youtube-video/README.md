# Youtube Video App

A simple YouTube-style video browser. The app renders a grid of video cards, category chips, a top search bar, and pagination controls.

## API

This project uses the FreeAPI endpoint:

`https://api.freeapi.app/api/v1/public/youtube/videos`

The request is made through Axios in `src/services/api/video.api.ts` and reads the base URL from `VITE_BASE_URL`.

## Setup

1. Install dependencies:

```bash
bun install
```

2. Make sure the API base URL is set in `.env`:

```bash
cp .env.example .env
```

3. Start the development server:

```bash
bun run dev
```

## Scripts

- `bun run dev` - start the Vite dev server
- `bun run build` - type-check and build the app for production
- `bun run lint` - run ESLint across the project
- `bun run preview` - preview the production build locally

## Stack

- React 19
- TypeScript
- Vite
- Axios
- Tailwind CSS
- ESLint

## Project Structure

- `src/components` - UI pieces such as the header, loader, search bar, video card, and error screen
- `src/services/api` - API calls and request logic
- `src/types` - TypeScript interfaces for the API response and video data
- `src/App.tsx` - main app logic, loading state, error handling, and pagination
- `src/main.tsx` - application entry point
