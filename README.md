# Notes Manager

A React-based notes management application that allows users to create, view, and delete notes. Built with Vite for fast development, using React's core state primitives (useState, useEffect) without any external state management libraries.

## How to Run

**Node Version:** v18 or higher recommended

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Component Breakdown

| Component | Description |
|-----------|-------------|
| `App` | The root component that holds all application state (notes array, loading state) and provides functions (addNote, deleteNote) to child components. |
| `NoteForm` | Handles new note creation with input validation. Manages local state for form fields and error messages. Title is required, description is optional. |
| `NoteList` | Renders the list of all notes or displays EmptyState when no notes exist. Receives notes array and delete handler via props. |
| `NoteItem` | Displays an individual note with its title, description, and a delete button. Purely presentational component. |
| `Loader` | An animated loading spinner shown for 1.5 seconds on initial load to simulate an API call. |
| `EmptyState` | A friendly message displayed when no notes exist, encouraging the user to create their first note. |

## State Explanation

All application state lives in the `App` component following React's "lifting state up" pattern:

```
App (state: notes[], isLoading)
├── NoteForm (receives: onAddNote function)
└── NoteList (receives: notes array, onDeleteNote function)
    ├── NoteItem (receives: note object, onDelete function)
    └── EmptyState (no props, shown when notes.length === 0)
```

**Data Flow:**
- State is managed in App using `useState`
- `useEffect` handles the initial loading simulation
- Functions (addNote, deleteNote) are passed down as props
- Child components call these functions to update state
- Changes in state trigger re-renders, updating the UI

## Assumptions/Limitations

1. **No Data Persistence:** Notes are stored in React state only and will be lost on page refresh. No localStorage or backend integration.

2. **Simple ID Generation:** Using `Date.now()` for unique note IDs, which is sufficient for this use case but would need improvement for production with concurrent users.

3. **No Edit Functionality:** Only create and delete operations are implemented as per the requirements.

4. **Client-Side Only:** The application runs entirely in the browser with no backend API calls.

5. **Loading Simulation:** The 1.5-second loader simulates an API fetch but doesn't actually fetch any data.
