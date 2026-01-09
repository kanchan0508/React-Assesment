import './NoteItem.css';

function NoteItem({ note, onDelete }) {
  const handleDelete = () => {
    onDelete(note.id);
  };

  return (
    <article className="note-item">
      <div className="note-item-header">
        <h3 className="note-item-title">{note.title}</h3>
        <button 
          className="note-item-delete"
          onClick={handleDelete}
          aria-label={`Delete note: ${note.title}`}
          title="Delete note"
        >
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            aria-hidden="true"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
            />
          </svg>
        </button>
      </div>
      {note.description && (
        <p className="note-item-description">{note.description}</p>
      )}
    </article>
  );
}

export default NoteItem;
