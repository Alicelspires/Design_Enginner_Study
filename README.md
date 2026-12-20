<div align="center">

  <img width="80px" alt="Icon for the data structure repository" src="./public/img/engine.png">

# Design_Enginner_Study

</div>

Practical studies and experiments on **Design Engineering**, combining frontend architecture, rendering performance, motion, and UI craft through interactive code demos.

## Overview

This repository serves as a hands-on laboratory to bridge visual design and software engineering. Instead of isolated notes, each topic is implemented as an interactive module inside a single application, comparing real-world patterns side by side.

## Modules & Documentation

| Module | Topic | Focus | Docs |
| :--- | :--- | :--- | :--- |
| **01** | State & Performance | Derived state vs unnecessary `useEffect` | [`docs/01-derived-state.md`](docs/01-derived-state.md) |
| **02** | Component Identity & State Reset | Unique `key` props vs array indexes | [`docs/02-list-identity.md`](docs/02-list-identity.md) |
| **03** | Performance & Rendering | `React.memo`, `useMemo`, `useCallback`, `lazy` + `Suspense` | [`docs/03-performance.md`](docs/03-performance.md) |
| **04** | Visual & Debugging | *(In progress)* | — |
| **05** | Motion & Physics | *(Planned)* Skeleton screens & UI transitions | — |
| **06** | Design Psychology | *(Planned)* | — |
| **07** | AI Craft & Audit | *(Planned)* | — |

## Tech Stack

- **React** + **TypeScript**
- **Vite**
- **CSS** 

## Project Structure

```text
├── docs/                  # Study notes and architectural references per module
├── public/img/            # Assets used in interactive demos
├── src/
│   ├── assets/            # Module-specific stylesheets
│   ├── components/        # Reusable UI and interactive demo blocks
│   ├── data/              # Structured module content and citations
│   ├── modules/           # Main interactive lab views
│   ├── ui/                # Layout wrappers (ModulesLayout, etc.)
│   └── App.tsx            # Sidebar navigation and module switcher
