# Debugging & Troubleshooting

## 1. Debugging workflow

1. Reproduce the issue with exact steps.
2. Identify whether it is UI, navigation, state, native build, network, auth, database, or storage.
3. Read the first meaningful error, not only the final stack line.
4. Reproduce with mock data to isolate backend issues.
5. Check Android logs and network response safely.
6. Fix the root cause and add a regression test.
7. Verify on both emulator and physical device.

## 2. Metro / JavaScript

### Metro cache issue

```bash
npx react-native start --reset-cache
```

### Dependency mismatch

```bash
npm install
npm ls
```

Check peer dependency warnings and confirm library compatibility with the React Native version.

## 3. Android build failures

```bash
cd android
./gradlew clean
./gradlew assembleDebug
```

Check:
- JDK version
- Android SDK path
- Gradle and Android Gradle Plugin compatibility
- Kotlin version required by dependencies
- Native module setup
- Reanimated Babel/plugin configuration required by installed version

Do not randomly upgrade Gradle, Kotlin, or compile SDK independently; follow the compatibility matrix.

## 4. Device connection

```bash
adb devices
adb logcat
```

If the device is unauthorized, unlock it and accept the debugging prompt. If no device appears, check cable mode, USB debugging, and platform tools.

## 5. Navigation bugs

Check:
- Screen is registered in the correct navigator.
- Route params are typed.
- Deep-link mapping matches actual route names.
- Android hardware back behavior is defined.
- Authenticated screens are gated after session resolution, not before it.

## 6. TanStack Query issues

Check:
- Query key changes when filters/IDs change.
- Query function returns the expected type.
- `enabled` condition is correct.
- Error is not swallowed.
- Mutation invalidates the right keys.
- User-specific cache is cleared on sign-out.
- Retry policy is not looping on authorization errors.

## 7. Supabase issues

Check:
- Project URL and public key match the intended environment.
- Auth redirect URL is allow-listed.
- User session exists.
- RLS is enabled and policy permits the operation.
- Foreign key and unique constraints are satisfied.
- Storage bucket privacy and signed URL expiry are correct.
- Client is not attempting privileged operations.

For RLS failures, test the same operation using two separate learner accounts. Do not disable RLS as a production workaround.

## 8. Google sign-in issues

Check:
- Android package name
- Debug and release SHA fingerprints
- Google OAuth client configuration
- Supabase provider enabled
- Redirect URL and app link/intent filter
- Browser/app callback handling
- Consent screen and scopes

A flow that works in debug may fail in release because signing fingerprints differ.

## 9. Video/player issues

Check:
- URL is reachable and not expired.
- Content type and codec are supported.
- Network permissions and TLS are valid.
- Signed URL has not expired.
- Player lifecycle handles screen background/foreground.
- Audio focus and Android back behavior are correct.

Do not log private signed URLs.

## 10. Logging rules

Safe to log:
- Screen name
- Non-sensitive error code
- Request correlation ID
- App version and device OS version

Never log:
- Passwords
- Access/refresh tokens
- OAuth authorization codes
- Private signed URLs
- Full personal records
- Payment credentials

## 11. Regression checklist

After a fix, test:
- Original reproduction steps
- Nearby navigation path
- Loading/error state
- Offline/reconnect if network-related
- Small screen and font scaling if layout-related
- Relevant automated test
