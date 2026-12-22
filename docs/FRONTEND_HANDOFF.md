# Jacphil Health — frontend handoff

Jacphil Health is a frontend-only healthcare technology site by Panthera Digital. **No clinical, account, booking, messaging, payment or record service is connected.** It must not be used to submit sensitive medical information or process real care. This handoff reflects the current implementation.

## Architecture
- Vite, React, TypeScript, React Router, Tailwind CSS v4, Lucide icons.
- `src/App.tsx`: public pages, shared layouts, dashboard navigation and `ProtectedRoute` presentation gate.
- `src/pages/AuthFlow.tsx`: shared branded forms for patient, practitioner and internal administrator sign-in, registration, application, recovery, status and verification interfaces.
- `src/lib/auth.tsx`: centralized `AuthService` contract, `AuthProvider` and `useAuth`. The default `unavailableAuthService` returns a truthful unavailable result without checking or transmitting credentials. It never creates a session. No localStorage is used for authentication.
- `src/pages/DeveloperDashboard.tsx` and `src/data/integration.ts`: Panthera Digital integration-planning workspace and proposed service contracts. No operational data or mock-response previews are displayed.
- `src/lib/gateway.ts` and `src/data/mock.ts`: **internal, unused fixture adapter and legacy fictional data** retained solely for future integration work. Current user-facing practitioner, appointment and dashboard views do not import or display these fixtures; `App.tsx` imports only general educational articles. Review or remove these fixtures before any production integration.
- `src/index.css` and page-scoped styles: established design system and responsive layouts.

## Current user experience
- Public home, about, planned services, directory unavailable state, health education, contact unavailable state, privacy and terms.
- Patient sign-in: email or phone, password, forgot password and create-account link. Submission reports that sign-in is unavailable; it does not check credentials or navigate to a dashboard.
- Practitioner sign-in: registered email or phone, password, forgot password, application and status links. Onboarding and status forms report that services are not connected; no credential or application is verified or stored.
- Internal administrator sign-in: administrator email, password and recovery link. There is no public admin link, provisioned account, hardcoded identity or working access.
- Patient, practitioner and admin dashboard routes have role-aware presentation gates and professional empty states in their existing navigation shells. No fictional appointments, payments, consultations, prescriptions, patient records, practitioner profiles or metrics are shown as live information.

## Phase 2 backend requirements
1. Replace `unavailableAuthService` with a secure, server-backed authentication implementation. The backend must issue and validate secure sessions, handle sign-out and recovery, and return an authenticated principal with a verified role. Never trust the URL, selected portal, browser state or frontend gate for authorization.
2. Enforce patient, practitioner, admin and developer permissions on **every API resource**; check record ownership, practitioner scope and privileged actions server-side. Add MFA, secure cookie/session handling, CSRF defenses where relevant, rate limits, audit logs and incident response.
3. Build secure registration, email/phone verification, password reset and consent flows. Provision administrator accounts through a controlled, audited process. Independently verify practitioner qualifications, licenses, jurisdictions and scope before granting clinical access.
4. Replace unused fixture data with authorized repositories and versioned contracts for profiles, scheduling, clinical records, investigations, prescriptions, payments, notifications and moderation. Include pagination, idempotent mutations, loading/empty/error states and observability. Never place secrets or protected records in the frontend bundle.
5. Complete privacy, accessibility, security, clinical safety and regulatory reviews; test against synthetic staging data before activating any real service.

**Important:** `ProtectedRoute` is only a UI presentation boundary. It is not security. No real account or protected data should be exposed to this frontend until backend authorization is implemented and independently tested.

See `FRONTEND_REVIEW.md` for the final review report and test scope.
