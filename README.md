# Todo List

A multi-page todo app built with React as a React project for the CTD React 26.4 cohort. Log in, then add, edit, complete, delete, search, sort and filter your todos. Changes are saved to a REST API and show up instantly in the interface.

Built for the Code the Dream **React v4** course.

## Live Demo

Not deployed yet. Run it locally using the steps below.
Demo: [Todolist.com](https://github.com/Eduaina)

## Screenshots

**Todos page (desktop)**

![Todos page on desktop](./src/assets/Screenshot%20(507).png)

**Todos page (mobile)**

![Todos page on mobile](./src/assets/Screenshot%20(508).png)

**Login page**

![Login page](./src/assets/Screenshot%20(506).png)

## Features

- Log in and log off with a session cookie and CSRF token
- Protected pages: opening `/todos` or `/profile` while logged out sends you to login, then back to the page you wanted
- Add, edit (click a todo's title), update, cancel update, and delete todos
- Todos update on screen right away and roll back if the server rejects the change
- Search todos by title, sort by title or date created, and filter by all, active or completed
- Page through todos 10 at a time with adjustable page sizes
- Profile page with total, active and completed counts
- Loading messages, error messages and empty-list messages
- Input length limits and required-field checks

## Technologies Used

- React 19 (hooks, `useReducer`, `useContext`, `useMemo`, `useCallback`)
- React Router for navigation and URL search params
- Vite for the dev server and build, with an `/api` proxy
- Plain CSS (`index.css` and `App.css`)
- ESLint
- The Code the Dream todo REST API

## Getting Started

**Prerequisites:** Node.js and npm, plus an account on the CTD Todo List demo site (accounts are created there, not in this app).

1. Clone the repository
   ```bash
   git clone https://github.com/Eduaina/todo-list.git
   cd todo-list
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Create a file named `.env` in the project root with:
   ```
   VITE_TARGET=https://ctd-learns-node-l42tx.ondigitalocean.app
   ```
4. Start the app and open [http://localhost:3001](http://localhost:3001)
   ```bash
   npm run dev
   ```

The dev server forwards every `/api` request to the address in `VITE_TARGET`, so the browser only talks to `localhost:3001`.

## Available Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server on port 3001 |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Design Decisions

- I used plain CSS with one deep blue (`rgb(17, 0, 128)`) for headers, buttons, links and checkboxes, and red only for errors and delete.
- White bordered boxes are the one repeated shape across the app, so every page feels like part of the same site.
- The sort and filter controls sit in a sidebar so the todo list stays at the top of the page, so the todo is more visible.
- All todo state lives in one reducer, and login state lives in a context, so components don't pass props down several levels.

## Future Improvements

- Register page inside the app
- Choose how many todos show per page
- Dark mode
- Tests for the reducer and key components

## What I Learned

- How the frontend connects to a backend: the Vite proxy, the `VITE_TARGET` setting, and why an account on the server is needed before logging in.
- How a reducer keeps add, edit, complete and delete changes predictable, including rolling back when a request fails.
- A code review caught an empty `useAuth` hook, which taught me to test the full login flow after every refactor.

## License

MIT. See [LICENSE](./LICENSE).

## Contact

GitHub: [Eduaina](https://github.com/Eduaina)