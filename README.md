# Property Listing

A cross-platform property-listing app built with Expo and React Native. The current codebase provides the app shell, Clerk authentication setup, and tab navigation; the property browsing tabs are still placeholder screens.

## Current functionality

- Clerk is configured at the app root with SecureStore-backed token caching.
- The app entry redirects signed-in users to the tab group and signed-out users to sign-up.
- Sign-up supports email/password registration and email verification.
- The sign-in screen is currently a placeholder.
- Home, Search, Saved, and Profile are available as tabs. These screens are scaffolding; property listings and saved-property behavior are not implemented yet.
- The Profile screen provides a sign-out action.

## Tech stack

- Expo SDK 54
- React Native 0.81
- Expo Router 6
- Clerk for authentication
- NativeWind for styling

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set the Clerk publishable key in the project-root `.env` file:

   ```dotenv
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key
   ```

   Get the publishable key from your Clerk application. This `EXPO_PUBLIC_` value is bundled into the client app; do not put secret keys in it.

3. Start the development server:

   ```bash
   npx expo start
   ```

Use the Expo CLI prompts to open the app on a simulator, device, or web.

## Available commands

| Command | Description |
| --- | --- |
| `npm run start` | Start the Expo development server |
| `npm run ios` | Start the app on an iOS simulator |
| `npm run android` | Start the app on an Android emulator |
| `npm run web` | Start the web version |
| `npm run lint` | Run Expo's ESLint configuration |

## Project structure

```text
app/
  _layout.tsx              Clerk provider and app root
  index.tsx                Authentication-based entry redirect
  (auth)/
    sign-in.tsx            Sign-in placeholder
    sign-up.tsx            Sign-up and email verification
  (root)/
    _layout.tsx            Auth-aware route-group layout
    (tabs)/
      _layout.tsx          Home, Search, Saved, and Profile tabs
      index.tsx
      search.tsx
      saved.tsx
      profile.tsx
assets/
  images/
  tab-icons/
```

Routes use Expo Router file-based routing. Parenthesized directory names are route groups and do not appear in the URL.
