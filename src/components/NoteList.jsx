import { NoteItem } from "./NoteItem";

export function NoteList({ notes, onDelete, onEdit }) {
  if (!notes || notes.length === 0) {
    return <p className="text-center mt-10 text-gray-600">No notes available.</p>;
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
