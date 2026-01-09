import NoteItem from '../NoteItem/NoteItem';
import EmptyState from '../EmptyState/EmptyState';
import './NoteList.css';

function NoteList({ notes, onDeleteNote }) {
  if (notes.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="note-list">
      <div className="note-list-header">
        <span className="section-title">Your Notes</span>
        <span className="note-list-count">
          {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </span>
      </div>
      {notes.map((note) => (
        <NoteItem 
          key={note.id} 
          note={note} 
          onDelete={onDeleteNote} 
        />
      ))}
    </div>
  );
}

export default NoteList;
