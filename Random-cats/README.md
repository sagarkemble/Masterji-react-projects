# CatCloud

A modern cat breed explorer built with React and TypeScript. The app fetches random cat breed data from an API and displays beautiful breed cards with images, temperament tags, origin details, lifespan, and weight information.

## Stack

- React 19
- TypeScript
- Vite
- Axios
- Tailwind CSS

## API

This project fetches cat breed data using Axios from a custom API endpoint configured through environment variables.

The request logic is handled in:

`src/services/api/cat.api.ts`

The base URL is read from:

`VITE_BASE_URL`

## Setup

1. Install dependencies:

```bash
bun install
```

2. Configure environment variables:

```bash
cp .env.example .env
```

3. Start the development server:

```bash
bun run dev
```

## Scripts

- `bun run dev` - start the Vite development server
- `bun run build` - build the project for production
- `bun run lint` - run ESLint
- `bun run preview` - preview the production build locally

## Project Structure

- `src/components` - reusable UI components like CatCard, Loader, and ErrorScreen
- `src/services/api` - API request logic
- `src/types` - TypeScript interfaces and type definitions
- `src/App.tsx` - main application logic and layout
- `src/main.tsx` - application entry point

## Components

- `CatCard.tsx` - displays cat breed details and image
- `Loader.tsx` - animated loading indicator
- `ErrorScreen.tsx` - friendly error UI with retry button

## Environment Variables

Example `.env` file:

```env
VITE_BASE_URL=https://your-api-url.com
```
