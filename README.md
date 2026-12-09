# Project Hub — Modern Workspace

A sleek, responsive project management dashboard built with **React**, **Vite**, and **Tailwind CSS** (v4), following Module 2 React interactivity principles (state management, immutable object/array updates, event handling, and component-driven architecture).

## Screenshot

![Project Hub UI](./public/assets/UI.png)

## Features

- **Live Project Summary**: Real-time overview of Total Projects, Pending Projects, Completed Projects, and Total Budget (dynamically calculated from unit budget × quantity).
- **Create & Edit Projects**:
  - Form with Project Name, Client Name, Project URL, Category, and Unit Budget.
  - Field-level validation for required fields, valid HTTP/HTTPS URLs, and positive numeric budgets.
  - Clear button to reset the form, and Edit mode to update existing projects.
- **Interactive Project Cards**:
  - Displays Project Name, Client Name, Category badge, Status badge, clickable domain link, Unit & Total Budget, and Quantity controls (`+` / `-`).
  - Toggle project status between **Pending** and **Completed** ("Mark Complete" / "Mark Pending").
  - Mark/unmark projects as **Favorite** (Starred).
  - Edit or Delete any project with instant summary updates.
- **Search, Filter & Sort (Combined)**:
  - Case-insensitive search by Project Name.
  - Filter by Category, Status, and Starred (Favorite) projects.
  - Sort by Project Name (A–Z / Z–A) or Total Budget (Low–High / High–Low).
  - Empty / Not Found state with a quick Reset Filters action.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
