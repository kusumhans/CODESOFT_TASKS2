# TaskFlow — React Todo App

A clean, responsive todo application built with **React, React Router, and Tailwind CSS**.

## Features

- ✅ Add a new task (title only — kept simple)
- ✏️ Edit an existing task inline
- ☑️ Mark tasks as completed / pending
- 📋 Separate views for **Pending** and **Completed** tasks (via React Router routes)
- 🗑️ Delete tasks
- 📱 Fully responsive layout with a collapsible mobile navigation menu
- 🌑 Dark black/gray theme throughout
- 🔔 Toast notifications built with plain DOM manipulation (`createElement`, `appendChild`, `classList`) layered alongside React state
- 💾 Tasks persist locally via `localStorage`
- 🎬 Smooth transitions and micro-animations throughout

## Tech Stack

- React 18 (`useState`, `useEffect`, Context API)
- React Router v6 (`/`, `/pending`, `/completed`)
- Tailwind CSS 3
- Vite (dev server & build tool)
- Vanilla JS DOM APIs for the toast system

## Project Structure

```
todo-app/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # App entry, Router + Context providers
    ├── App.jsx                # Route definitions & layout
    ├── index.css              # Tailwind directives + toast styles
    ├── components/
    │   ├── Navbar.jsx         # Responsive nav with mobile hamburger
    │   ├── TaskForm.jsx       # Add/Edit form
    │   ├── TaskItem.jsx       # Single task row (complete/edit/delete)
    │   ├── TaskList.jsx       # Renders a list of TaskItem
    │   └── EmptyState.jsx     # Empty list placeholder
    ├── pages/
    │   ├── Home.jsx           # All tasks (pending + completed sections)
    │   ├── Pending.jsx        # Pending-only view
    │   └── Completed.jsx      # Completed-only view
    ├── context/
    │   └── TaskContext.jsx    # Global task state, CRUD actions
    └── utils/
        ├── toast.js           # DOM-manipulation toast notifications
        └── storage.js         # localStorage persistence helpers
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (usually http://localhost:5173)
```

### Build for production

```bash
npm run build
npm run preview
```

## Notes

- Tasks are seeded with a few sample items on first run and then persisted to `localStorage`, so your data survives page refreshes.
- The checkmark "pop" animation and toast notifications intentionally use direct DOM APIs (`appendChild`, `classList`) to demonstrate manipulating the DOM outside of React's render cycle, alongside the React-driven UI.
- Responsive breakpoints: the navigation collapses into a hamburger menu below the `sm` (640px) breakpoint; the task list and form remain single-column and touch-friendly across phone, tablet, and desktop widths.
