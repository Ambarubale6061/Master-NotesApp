import React, { useState, useEffect } from "react";
import api from "../services/api";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [editContent, setEditContent] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data.notes); // adjust if API returns differently
    } catch (err) {
      console.error(err);
    }
  };

  // Create Note
  const handleCreate = async () => {
    try {
      const res = await api.post("/notes", { title, content });
      const noteId = res.data.note._id;

      if (file) {
        const form = new FormData();
        form.append("file", file);
        const up = await api.post("/upload", form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        await api.put(`/notes/${noteId}`, {
          attachments: [{ filename: up.data.filename, url: up.data.url }],
        });
      }

      setTitle("");
      setContent("");
      setFile(null);
      fetchNotes(); // refresh notes list
    } catch (err) {
      alert("Create failed: " + (err.response?.data?.message || err.message));
    }
  };

  // Delete Note
  const handleDelete = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) {
      alert("Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  // Start Editing
  const handleEdit = (note) => {
    setEditingNote(note._id);
    setEditContent(note.content);
  };

  // Save Edited Note
  const handleSave = async (id) => {
    try {
      const res = await api.put(`/notes/${id}`, { content: editContent });
      setNotes(notes.map((n) => (n._id === id ? res.data.note : n)));
      setEditingNote(null);
    } catch (err) {
      alert("Update failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Create Note */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full p-2 border mb-2"
        />
        <ReactQuill value={content} onChange={setContent} />
        <div className="mt-2 flex items-center gap-2">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <button
            onClick={handleCreate}
            className="px-3 py-2 bg-blue-600 text-white rounded"
          >
            Create
          </button>
        </div>
      </div>

      {/* Notes List */}
      <div className="space-y-4">
        {notes.map((note) => (
          <div key={note._id} className="border p-3 rounded shadow bg-gray-50">
            {editingNote === note._id ? (
              <>
                <ReactQuill value={editContent} onChange={setEditContent} />
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => handleSave(note._id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingNote(null)}
                    className="bg-gray-500 text-white px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="font-bold text-lg">{note.title}</h2>
                <div dangerouslySetInnerHTML={{ __html: note.content }} />
                {note.attachments?.length > 0 && (
                  <div className="mt-2">
                    {note.attachments.map((file, i) => (
                      <a
                        key={i}
                        href={file.url}
                        target="_blank"
                        className="text-blue-600 mr-2"
                      >
                        {file.filename}
                      </a>
                    ))}
                  </div>
                )}
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(note)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
