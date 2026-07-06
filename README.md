# Suoraan Vankilaan

A browser app that points toward the nearest prison in Finland. It uses the
browser's location to find the nearest prison and, when available, device
orientation data to show the direction.

This is an implementation of an inside joke.

## Stack

- Vite
- TypeScript
- Lit
- npm

## Getting Started

Install dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

Build for production:

```sh
npm run build
```

Run tests:

```sh
npm run test
```

Run TypeScript checks:

```sh
npm run typecheck
```

Check formatting, linting and import order:

```sh
npm run check
```

Apply formatting, lint fixes and organize imports:

```sh
npm run check:fix
```

## Browser Behavior

The app asks for location access so it can calculate the nearest prison. If the
browser provides a compass heading through device orientation APIs, the app shows
a direction indicator. If heading data is unavailable, it still shows the nearest
prison, distance, address, source link, and Google Maps link.

## Data

Prison names, addresses, source URLs, and coordinates are stored statically in
`src/prisons.ts`. Prison source links point to Rikosseuraamuslaitos prison pages.
