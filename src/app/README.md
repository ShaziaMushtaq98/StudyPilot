# Recovered StudyPilot application

`restored-app.js` is the complete browser application recovered from the
published StudyPilot deployment. The deployment did not publish source maps,
so the original TypeScript names and file boundaries cannot be recreated
losslessly. The bundle is kept intact to avoid changing the design or behavior.

The recovered application includes the original React components, router,
motion effects, Lucide icons, inline SVG artwork, demo data, local-storage
progress, and all student and parent screens.

## Routes

- `/` — sign in
- `/today` — today's flight plan
- `/diary` — diary
- `/task/:taskId` — guided task and quiz flow
- `/subjects` — subjects
- `/practice-topic/:topic` — topic practice
- `/progress` — student progress
- `/rewards` — rewards
- `/parent/signup` — parent sign-up
- `/parent` — parent dashboard
- `/parent/view/:screen` — parent preview
- `/parent/progress` — child's progress
- `/parent/gaps` — learning gaps
- `/parent/settings` — parent settings
- `/parent/onboarding` — parent onboarding

`App.tsx` mounts this recovered application and returns the original runtime's
cleanup function for React development mode.
