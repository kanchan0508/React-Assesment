import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm/NoteForm';
import NoteList from './components/NoteList/NoteList';
import Loader from './components/Loader/Loader';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(loadingTimer);
  }, []);

  const addNote = (newNote) => {
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const deleteNote = (noteId) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId));
  };

  if (isLoading) {
    return (
      <div className="app">
        <Loader />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">Notes Manager</h1>
          <p className="app-subtitle">Organize your thoughts, one note at a time</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="app-content">
            <section aria-label="Create new note">
              <NoteForm onAddNote={addNote} />
            </section>

            <section aria-label="Your notes">
              <NoteList notes={notes} onDeleteNote={deleteNote} />
            </section>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            Built with React | <a href="https://codetikki.com" target="_blank" rel="noopener noreferrer">Codetikki</a> Assessment
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
