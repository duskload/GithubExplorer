# GitHub Explorer

A React Native app for searching GitHub repositories.

## Requirements

- Node.js 22.11 or newer
- For iOS: macOS, Xcode, and an iOS Simulator
- For Android: Android Studio and an emulator or connected device

## Run

Install dependencies:

```sh
npm ci
```

Start Metro:

```sh
npm start
```

In another terminal, run one of these commands:

```sh
npm run ios
```

```sh
npm run android
```

## Android release APK

[Download the Android release APK](android/app-release.apk).

## Key decisions

## Why this stack
I choose feature-based architecture since it is easily scalable. Also, a lot of developers can work in the same codebase and never touch each other code.

Picking `react-navigation/native` because it renders native components, which makes app feel more native.

`@tanstack/react-query` for handling server state, and `zustand` for UI state. We don't have a complex state, otherwise I would pick redux.

Picking FlashList because it's the best library for long lists of data in react native. It's built for NewArchitecture, and it does a lot of virtualization improvements under the hood.

Axios for clear error states, timeouts. Netinfo for handling offline/online state.

## Performance optimizations

- FlashList virtualized list, it uses stable components, render predictable cards, and images. 
- Use useMemo, memo, useCallback
- Stable styles—only when theme is changed
- AbortSignal for cancelling obsolete requests

### Performance monitor screenshots

Android results screen with the UI frame rate overlay:

![Android results screen showing the UI performance overlay](docs/images/android-performance.jpg)

iOS results screen with the React Native performance monitor showing RAM, UI FPS, and JS FPS:

![iOS results screen showing RAM, UI FPS, and JS FPS](docs/images/ios-performance.jpg)

**Search timing samples**

For 100 results per page:

- Slower first searches laid out the first result in about **2.4–2.8 seconds**.
- Repeated searches laid out the first result in about **80–150 ms**.

Also looked on iOS and Android Profiler, all looks good, no major hangs or leaks.

## What would you improve?

1. Add more test coverage
2. Add localization, and put all copy / wording into one place and use from there (by one place I've meant on the feature level)
3. Improved timezons and time handling
4. Add E2E tests
5. Add latest searches (for example - 3 latest searches). Save searches between sessions.
6. Add more details to repository details screen
