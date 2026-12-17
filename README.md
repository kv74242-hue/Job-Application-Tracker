# Job Application Tracker

A responsive, dark-themed React application for tracking job applications across every stage of the hiring pipeline.

**Live Demo:** https://job-application-tracker-8qjn.vercel.app/

## Screenshots

<!-- Upload screenshots to an assets/ folder and uncomment below
![Dashboard](./assets/dashboard.png)
![Application Detail](./assets/detail.png)
-->

## Features

- **Full CRUD Management:** Add, view, edit, and delete job applications with inline form validation and delete confirmation.
- **Live Pipeline Stats:** Real-time dashboard counters for Total, Interview, Offer, and Rejected applications derived directly from state.
- **Search & Status Filtering:** Instant case-insensitive search by company or role combined with status filtering.
- **Detailed Records:** Track applied dates, salary expectations, external job links, and personal notes.
- **Persistent Storage:** Saves applications to `localStorage` so data persists across page reloads.
- **Client-Side Routing:** Multi-page navigation (`/`, `/add`, `/applications/:id`), custom 404 page, and Vercel SPA rewrite configuration (`vercel.json`).

## Tech Stack

- **Frontend:** React, Vite, React Router (`react-router-dom`)
- **Styling:** Custom CSS with dark-mode CSS variables and responsive grid layout
- **Storage:** Browser `localStorage`
- **Deployment:** Vercel

## Run Locally

```bash
git clone [https://github.com/](https://github.com/)<your-github-username>/job-application-tracker.git
cd job-application-tracker
npm install
npm run dev
```
