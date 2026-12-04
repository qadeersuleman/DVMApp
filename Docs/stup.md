# Setup Guide — React Native CLI (Android)

This guide describes a clean local setup. Exact versions change; use the current React Native environment guide for the selected release.

## 1. Prerequisites

- Node.js LTS compatible with the selected React Native version
- JDK version required by that React Native / Android Gradle Plugin release
- Android Studio and Android SDK
- Android SDK Platform and Build Tools required by the project
- Android emulator or USB-debugging-enabled Android device
- Git

Follow the official environment instructions: https://reactnative.dev/docs/set-up-your-environment

## 2. Create project

```bash
npx @react-native-community/cli@latest init DreamsAcademyMobile
cd DreamsAcademyMobile
```

Choose the TypeScript template if prompted or use the CLI's supported default for the selected release.

## 3. Android environment check

```bash
java -version
node --version
npm --version
adb version
adb devices
```

`adb devices` should show an authorized emulator/device. If a physical device shows `unauthorized`, unlock it and accept the USB debugging prompt.

## 4. Start Metro and run Android

Terminal 1:

```bash
npm start
```

Terminal 2:

```bash
npm run android
```

If Gradle gets stuck after a dependency/configuration change:

```bash
cd android
./gradlew clean
cd ..
npm run android
```

Use clean builds as a troubleshooting step, not after every code edit.

## 5. Install core dependencies

Install compatible versions according to each package's current React Native instructions.

```bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install @react-navigation/bottom-tabs
npm install @tanstack/react-query zustand
npm install react-hook-form zod
npm install lucide-react-native
```

React Navigation native dependencies, Reanimated, Gesture Handler, and MMKV require their own native installation/configuration steps. Follow each library's official setup guide and rebuild the Android app after native dependency changes.

## 6. Add Supabase later

```bash
npm install @supabase/supabase-js
```

Configure a supported React Native storage adapter for auth persistence. Do not assume browser localStorage exists in React Native. Use the current Supabase React Native guide and a secure session-storage approach.

## 7. Environment variables

Create a local `.env` file only after selecting an environment configuration approach.

Example placeholders:

```env
APP_ENV=development
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
```

These are placeholders. Never add service-role keys, OAuth client secrets, payment secrets, or private signing keys to the app. Add `.env` to `.gitignore`.

## 8. Recommended scripts

Add scripts supported by the project:
- `android`
- `start`
- `lint`
- `typecheck`
- `test`

Do not copy scripts blindly; verify actual tool configuration.

## 9. First-run checklist

- [ ] App launches on Android emulator.
- [ ] App launches on a physical device.
- [ ] App icon and display name are correct.
- [ ] Navigation works with Android back button.
- [ ] Fonts and logo render correctly.
- [ ] Light/dark theme switching works.
- [ ] No credentials are committed.
- [ ] Release build can be generated locally.


## 10. First milestone without credentials

The app must boot and work in guest mode without creating a Supabase project:
- Use local mock repositories for subjects, videos, notes, batches, quizzes, and mock tests.
- Add `Continue as Guest` to the welcome screen.
- Hide/disable Google sign-in until OAuth credentials and redirect setup are available.
- Do not require `.env` to run mock mode.
- Keep `.env.example` with placeholders only when environment config is introduced.
