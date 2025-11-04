# Ephemeral - Frontend

This is a guide with useful information about the Frontend for Ephemeral! A social network with AI built with React and TailwindCSS.

## Table of Contents

- [Key Features](#key-features)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Running Tests](#running-tests)
- [Deployment](#deployment)

## Key Features ✨

- ✅ Modular and reusable React components with clean architecture.
- ✅ Integration with FastAPI backend via REST API.
- ✅ Authentication and profile management with JWT and OAuth2 (Google).
- ✅ Real-time updates and caching using Zustand.
- ✅ Responsive UI built with Tailwind CSS.
- ✅ Routing and protected routes via React Router.
- ✅ Scalable project structure for feature-based growth.

## Prerequisites 📌

This project uses Docker 🐳 to manage FastAPI server, PostgreSQL and Redis, ensuring a fast and consistent setup. Before getting started, make sure you have the following installed:

- [NodeJS (We are using 20.19.5 version)](https://nodejs.org/en/download)

Verify that Node (with npm package manager), (if it´s possible, install the same versions as us to ensure that we avoid any conflict):

```bash
node --version
npm --version
```

## Project Structure 📂

The project follows a modular structure to facilitate scalability and maintenance:
**/src**
├── **assets/** Images, icons, and static resources
├── **components/** Reusable UI components
├── **i18n/** Internationalization configuration and translation files.
├── **lib/** Helper and utility functions
├── **pages/** Main app pages and views
├── **routes/** API layer that defines and manages backend endpoints.
├── **schemas/** Data validation and typing schemas (with Yup library).
├── **stores/** Global state (Auth, Theme, etc.)
├── **types/** Type definitions and reusable data structures (interfaces, enums, etc.).
├── **App.jsx** # Root component
└── **main.jsx** # Entry point

## Tech Stack 🛠️

This project is built with a modern and scalable technology stack:

### Frontend:

- [React + Vite](https://es.react.dev/): Lightning-fast build tool and modern React setup.
- [TypeScript](typescriptlang) Provides static typing, safety, and improved developer experience.
- [TailwindCSS](https://tailwindcss.com/): Utility-first styling for clean, responsive UI.
- [React Router](https://reactrouter.com/): Declarative routing for React.
- [Zustand](https://zustand-demo.pmnd.rs/): Lightweight state management.
- [react-hook-form](https://react-hook-form.com/) High-performance form handling with built-in validation and minimal re-renders.
- [yup](https://www.npmjs.com/package/yup) Schema validation library, used with `react-hook-form` for robust form validation.
- [Motion](https://motion.dev/): Animation and motion library for React.

## Installation & Setup 🚀

If We want to run the project, We need to execute the following commands:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/miguel02jm/Ephemeral-Frontend.git
    cd Ephemeral-Frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Then open [http://localhost:5173](http://localhost:5173) in your browser.
4.  **Build for production:**
    ```bash
    npm run build
    ```
5.  **Preview production build:**
    ```bash
    npm run preview
    ```

## Environment Variables ⚙️

For the application to work correctly, you must contact with the host of this repository to send you the `.env` file:

## Running Tests ✅

_Section in development_

## Deployment 📦

_Section in development_
