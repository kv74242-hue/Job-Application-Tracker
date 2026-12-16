# Job Application Tracker

A responsive, dark-themed web application built with React and React Router to organize and track job applications through every stage of the hiring pipeline.

**Live Demo:** https://job-application-tracker-8qjn.vercel.app/

## Features

- **Full CRUD Workflow:** Add, view, edit, and delete job applications with inline form validation and delete confirmation.
- **Pipeline Analytics:** Live dashboard counters for Total, Interview, Offer, and Rejected applications derived directly from state.
- **Search & Filtering:** Instant case-insensitive search by company or role combined with status filtering.
- **Detailed Tracking:** Store applied dates, salary expectations, external job posting links, and personal notes.
- **Persistent Storage:** Custom `useLocalStorage` hook to persist records across browser reloads.
- **Client-Side Routing:** Multi-page navigation with dynamic detail routes (`/applications/:id`), a 404 fallback page, and Vercel SPA rewrites.

## Tech Stack

- **Frontend:** React, Vite, React Router (`react-router-dom`)
- **Styling:** Custom CSS with dark-mode design tokens and responsive grid layout
- **Deployment:** Vercel

## Run Locally

```bash
git clone <your-repo-url>
cd job-application-tracker
npm install
npm run dev
