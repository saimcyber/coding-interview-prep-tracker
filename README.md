# PrepTrack — Coding Interview Prep Tracker

**CS4032 Web Programming — Assignment 3 (Next.js Frontend)**

| | |
|---|---|
| Group | G20 |
| Topic | #28 — Coding Interview Prep Tracker (Education) |

| Member | Roll number |
|---|---|
| Saim Zaib | 24I-2023 |
| Abdullah Sajid | 24I-2101 |
| Muhammad Amish | 24I-2099 |

## About the app

PrepTrack helps students prepare for coding interviews. It lists 24 classic interview problems grouped by topic and difficulty, where each problem has a detail page with its statement, examples, constraints and hints. Students can mark problems as solved, follow their progress per topic and difficulty, and book a mock interview through a validated form.

This is a frontend-only project. All data is mock data in `data/`, and "server" actions such as marking solved or booking an interview only update React state and show a confirmation.

## Tech stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4

## How to run

```bash
npm install
npm run dev
```

Then open http://localhost:3000. To check a production build, run `npm run build`.

## Routes

| Route | What it shows |
|---|---|
| `/` | Home page: hero, problem stats, topic cards and featured problems |
| `/problems` | All problems with search by title, topic filter, difficulty filter and sort |
| `/problems/[id]` | Dynamic route: one problem's statement, examples, constraints, hints and a "mark solved" button. Unknown IDs show the 404 page |
| `/progress` | Progress dashboard: solved count, progress bars per difficulty and per topic, solved list |
| `/mock-interview` | Mock interview booking form with client-side validation and a confirmation summary |
| `/about` | What the app is for, how it works and the team |
| any other URL | Custom 404 page (`app/not-found.tsx`) |

## Folder structure

```
app/          routes (layout, pages, loading and not-found)
components/   reusable typed components
data/         mock data (problems and topics)
types/        TypeScript types for the data
public/       topic icons and team avatars
```

## Contributions

| Member | Pages | Components / other work |
|---|---|---|
| Saim Zaib | `/` (Home), `/about`, `not-found.tsx`, root `layout.tsx` | Project setup, types and mock data, `Navbar`, `Footer`, `Button`, `Badge`, `SectionHeading`, `StatCard`, `TopicCard`, `ProblemCard`, README |
| Abdullah Sajid | `/problems`, `/problems/[id]`, `problems/loading.tsx` | `SearchBar`, `FilterSelect`, `ProblemExplorer`, `HintReveal` |
| Muhammad Amish | `/progress`, `/mock-interview` | `ProgressProvider`, `MarkSolvedButton`, `ProgressBar`, `ProgressDashboard`, `FormField`, `InterviewForm` |

## Links

- GitHub repository: https://github.com/saimcyber/coding-interview-prep-tracker
- Video demo: submitted on Google Classroom with the code (A3_G20_Video.mp4)
- Live demo (Vercel): https://coding-interview-prep-tracker-zeta.vercel.app

## AI tools used

Claude was used as a coding assistant for planning the structure and for help writing and reviewing parts of the code. Each member has reviewed and can explain the code for their own part.
