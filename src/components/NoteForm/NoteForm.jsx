import { useState } from 'react';
import './NoteForm.css';

function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Title is required');
      return;
    }

    const newNote = {
      id: Date.now(),
      title: trimmedTitle,
      description: description.trim(),
    };

    onAddNote(newNote);

    setTitle('');
    setDescription('');
    setError('');
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (error) {
      setError('');
    }
  };

  const isSubmitDisabled = !title.trim();

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <span className="section-title">Add Note</span>
      
      <div className="note-form-group">
        <label htmlFor="note-title" className="note-form-label">
          Title<span className="required">*</span>
        </label>
        <input
          type="text"
          id="note-title"
          className={`note-form-input ${error ? 'error' : ''}`}
          placeholder="Enter note title..."
          value={title}
          onChange={handleTitleChange}
          aria-describedby={error ? 'title-error' : undefined}
          aria-invalid={error ? 'true' : 'false'}
        />
        {error && (
          <div id="title-error" className="note-form-error" role="alert">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {error}
          </div>
        )}
      </div>

      <div className="note-form-group">
        <label htmlFor="note-description" className="note-form-label">
          Description
        </label>
        <textarea
          id="note-description"
          className="note-form-textarea"
          placeholder="Enter note description (optional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
        />
      </div>

      <button 
        type="submit" 
        className="note-form-submit"
        disabled={isSubmitDisabled}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Add Note
      </button>
    </form>
  );
}

export default NoteForm;
