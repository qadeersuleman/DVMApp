# Authentication & Security

## Guest mode before backend configuration

Guest mode is a local application state, not authenticated identity. It grants access only to content explicitly marked public/preview. It must not unlock private resources, enrolment-only videos, learner records, or account features. The UI must never treat a guest as an authenticated user.

## 1. Authentication options

Supported product flows:
- Email/password (if academy chooses to support it)
- Google OAuth
- Password reset
- Sign out
- Account deletion request

Do not add phone OTP, magic links, or other providers until requirements and operational costs are confirmed.

## 2. Supabase Auth setup

1. Create separate development, staging, and production projects.
2. Configure allowed redirect URLs.
3. Enable only required providers.
4. Configure Google OAuth credentials in the provider console.
5. Register Android package name and signing fingerprints.
6. Add verified deep-link/intent-filter configuration.
7. Test callback handling on debug and release builds.
8. Confirm session persistence and refresh behavior.

Follow the current official Supabase React Native authentication guide. Provider setup screens and SDK APIs may change.

## 3. Session handling

- Use the supported Supabase client and React Native storage adapter.
- Never store passwords.
- Do not log access/refresh tokens.
- Clear user-scoped cache on sign-out.
- Handle expired sessions and refresh failures.
- Require re-authentication for sensitive account operations.
- Do not build a custom token system unless there is a specific reviewed requirement.

## 4. Authorization

Authentication answers “who is signed in?” Authorization answers “what may they access?”

- Enforce ownership with Postgres RLS.
- Use `auth.uid()` in policies.
- Do not trust `user_id`, `role`, `is_admin`, or enrolment status sent by the client.
- Privileged role assignment must be controlled by trusted server/admin processes.
- Protect lesson resources and signed URLs.
- Verify course enrolment before returning restricted content.

## 5. Google OAuth safety

- Use official OAuth SDK/provider flow.
- Validate redirect URI and package configuration.
- Do not collect Google passwords inside the app.
- Handle user cancellation gracefully.
- Never hardcode OAuth client secrets in the app.
- Review consent screen, requested scopes, and privacy policy.

## 6. Data protection

- Collect only data required for learning.
- Avoid storing sensitive identity documents unless legally and operationally necessary.
- Use HTTPS/TLS.
- Restrict Storage buckets and use short-lived signed URLs for private resources.
- Apply file size/type validation and malware scanning where uploads are allowed.
- Define retention, export, and deletion processes.
- Keep analytics events minimal and non-sensitive.

## 7. Mobile application hardening

- Keep secrets out of the bundle and repository.
- Use release signing securely; never commit keystores or passwords.
- Avoid verbose production logs.
- Validate all input on server as well as client.
- Apply rate limits to authentication and sensitive functions.
- Use dependency auditing and timely updates.
- Consider root/tamper signals only as risk signals, not as sole authorization controls.
- Do not promise complete protection against screenshots, reverse engineering, or rooted devices.

## 8. Security release checklist

- [ ] RLS enabled and tested on all exposed tables.
- [ ] Service-role key absent from mobile bundle.
- [ ] OAuth redirect and package fingerprints verified.
- [ ] User A cannot access User B's records.
- [ ] Private lesson files are not publicly exposed.
- [ ] Sign-out clears local user-specific data.
- [ ] Account deletion flow is documented.
- [ ] No tokens or passwords in logs.
- [ ] Dependency and release signing review completed.


## 9. Initial release: no credentials yet

For the current development phase:
- Do not require Supabase URL or keys to run the app.
- Use mock repositories for public academy content.
- Keep Google sign-in button disabled with a clear “Coming soon” label, or hide it until configured; never simulate success.
- Make Continue as Guest functional and immediately available.
- Do not create a fake user or persist a fake auth token for guest mode.
- Store only non-sensitive guest preferences/bookmarks locally, if needed.
- Keep all personal/learner-specific screens gated until a real authentication provider is configured.

## 10. Guest security boundaries

Guest access is not authorization to private data:
- Only public content is visible.
- Enrolled-only resources and learner progress remain protected.
- Guest quiz attempts are local by default; enable server-side anonymous attempts only after anti-abuse and privacy review.
- When the backend is introduced, enforce public/private visibility through RLS and trusted server checks.
