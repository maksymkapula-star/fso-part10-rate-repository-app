# Rate Repository App

Full Stack Open part 10: a React Native (Expo SDK 55) app for rating GitHub repositories.

## Expo QR code

<ADD THE SCREENSHOT OF THE EAS UPDATE QR CODE HERE (exercise 10.28)>

## Running locally

1. Start the [rate-repository-api](https://github.com/fullstack-hy2020/rate-repository-api) server.
2. Copy `.env.example` to `.env` and point `EXPO_PUBLIC_APOLLO_URI` at the API, e.g. `http://192.168.1.10:4000/graphql`
   (use your machine's LAN IP when running on a phone).
3. `npm install` and `npm start`.

| Command | What it does |
|---|---|
| `npm start` | Expo dev server |
| `npm test` | Jest tests |
| `npm run lint` | ESLint |
