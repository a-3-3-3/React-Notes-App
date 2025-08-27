import { useState, useEffect } from "react";
import axios from "axios";
import { NoteForm } from "./components/NoteForm";
import { NoteList } from "./components/NoteList";

const API_URL = "http://localhost:3001/notes";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchNotes = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(API_URL);
      const notesData = res.data.notes || res.data;
      setNotes(notesData);
    } catch (err) {
      setError("Failed to fetch notes");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (newNote) => {
    setError("");
    try {
      await axios.post(API_URL, newNote);
      fetchNotes();
    } catch (err) {
      setError("Failed to add note");
      console.error(err);
    }
  };

  const deleteNote = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    setError("");
    try {
      await axios.delete(`${API_URL}/${id}`);
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
    } catch (err) {
      setError("Failed to delete note");
      console.error(err);
    }
  };

  const handleEdit = (note) => {
    setEditNote(note);
  };

  const updateNote = async (updatedNote) => {
    setError("");
    try {
      await axios.put(`${API_URL}/${updatedNote._id}`, updatedNote);
      setEditNote(null);
      fetchNotes();
    } catch (err) {
      setError("Failed to update note");
      console.error(err);
    }
  };

  return (
    <div className="app p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Notes App
      </h1>

      {error && (
        <div className="error-message mb-4 text-red-600 text-center">{error}</div>
      )}

      {loading ? (
        <p className="text-center text-gray-500">Loading notes...</p>
      ) : editNote ? (
        <EditNoteForm
          note={editNote}
          onCancel={() => setEditNote(null)}
          onSave={updateNote}
        />
      ) : (
        <NoteForm onAddNote={addNote} />
      )}

      <NoteList notes={notes} onDelete={deleteNote} onEdit={handleEdit} />
    </div>
  );
}

function EditNoteForm({ note, onCancel, onSave }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tags, setTags] = useState(note.tags.join(", "));

  const handleSubmit = (e) => {
    e.preventDefault();
    const tagsArray = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    if (!title.trim() || !content.trim()) {
      alert("Title and Content are required");
      return;
    }

    onSave({ ...note, title, content, tags: tagsArray });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="note-form mb-6 p-6 bg-white rounded shadow-md max-w-xl mx-auto"
    >
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="input-title w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        className="input-content w-full mb-4 p-2 border border-gray-300 rounded h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="input-tags w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <div className="flex items-center">
        <button
          type="submit"
          className="btn-submit bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition-colors duration-200"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn-cancel bg-gray-400 text-white px-4 py-2 rounded ml-3 hover:bg-gray-500 transition-colors duration-200"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
