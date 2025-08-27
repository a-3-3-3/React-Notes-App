export function NoteItem({ note, onDelete, onEdit }) {
  return (
    <div className="note-item">
      <h3 className="text-xl font-semibold mb-2">{note.title}</h3>
      <p className="mb-3 whitespace-pre-wrap">{note.content}</p>
      {note.tags && note.tags.length > 0 && (
        <div className="tags mb-3">
          {note.tags.map((tag, idx) => (
            <span key={idx} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="actions">
        <button
          onClick={() => onEdit(note)}
          className="btn-edit"
          aria-label={`Edit note ${note.title}`}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(note._id)}
          className="btn-delete"
          aria-label={`Delete note ${note.title}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
