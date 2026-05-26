import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "../App.css";

function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("newest");
  const [toast, setToast] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [isListening, setIsListening] = useState(false);

  const fileInputRef = useRef(null);

  const API = "http://localhost:3001/api/notes";
  const token = sessionStorage.getItem("token"); //session timeout when the user close the home page
  const user = JSON.parse(sessionStorage.getItem("user"));

  const config = {
    headers: {
      Authorization: token,
    },
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const getNotes = async () => {
    try {
      const res = await axios.get(API, config);
      setNotes(res.data);
    } catch (error) {
      showToast("Failed to load notes");
    }
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setImage(null);
    setEditId(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const addOrUpdateNote = async () => {
    if (!title.trim() || !content.trim()) {
      showToast("Please enter title and content");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);

      if (image) {
        formData.append("image", image);
      }

      if (editId) {
        await axios.put(`${API}/${editId}`, formData, config);
        showToast("Note updated successfully");
      } else {
        await axios.post(API, formData, config);
        showToast("Note added successfully");
      }

      resetForm();
      getNotes();
    } catch (error) {
      showToast("Something went wrong");
    }
  };

  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
    setImage(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
  };

  const deleteNote = async () => {
    try {
      await axios.delete(`${API}/${deleteId}`, config);
      setDeleteId(null);
      showToast("Note deleted successfully");
      getNotes();
    } catch (error) {
      showToast("Failed to delete note");
    }
  };

  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    window.location.href = "/login";
  };

  const filteredNotes = notes
    .filter(
      (note) =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase())
    )

    //PIN NOTES 
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) {
        return b.isPinned - a.isPinned;
      }
    
      if (filter === "newest")
        return new Date(b.createdAt) - new Date(a.createdAt);
    
      if (filter === "oldest")
        return new Date(a.createdAt) - new Date(b.createdAt);
    
      if (filter === "az")
        return a.title.localeCompare(b.title);
    
      return 0;
    });

  useEffect(() => {
    getNotes();
  }, []);

  //voice function
  const startVoiceRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
  
    if (!SpeechRecognition) {
      showToast("Voice recognition not supported");
      return;
    }
  
    const recognition = new SpeechRecognition();
  
    recognition.lang = "en-US";
    recognition.start();
  
    setIsListening(true);
  
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
  
      setContent((prev) => prev + " " + transcript);
    };
  
    recognition.onend = () => {
      setIsListening(false);
    };
  };

  return (
    <div className="app">
      {toast && <div className="toast">{toast}</div>}

      {deleteId && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Delete Note?</h2>
            <p>Are you sure you want to delete this note?</p>

            <div className="modal-actions">
              <button className="delete-btn" onClick={deleteNote}>
                Yes, Delete
              </button>
              <button className="cancel-btn" onClick={() => setDeleteId(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        <div className="topbar">
          <div>
            <h1>📝 Notes App</h1>
            <p className="subtitle">
              Welcome, {user?.name} — manage your private notes
            </p>
          </div>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="form-card">
          <input
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter note content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            className="voice-btn"
            onClick={startVoiceRecognition}
          >
            {isListening ? "🎙️ Listening..." : "🎙️ Record Voice Note"}
          </button>

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={(e) => setImage(e.target.files[0])}
          />

          <div className="button-row">
            <button className="primary-btn" onClick={addOrUpdateNote}>
              {editId ? "Update Note" : "Add Note"}
            </button>

            {editId && (
              <button className="cancel-btn" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </div>
        </div>

        <div className="tools">
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="az">Title A-Z</option>
          </select>
        </div>

        <div className="notes-count">Total Notes: {filteredNotes.length}</div>

        <div className="notes-grid">
          {filteredNotes.length === 0 ? (
            <p className="empty">No notes found</p>
          ) : (
            filteredNotes.map((note) => (
              <div className="note-card" key={note._id}>
                {note.imageUrl && (
                  <img src={note.imageUrl} alt={note.title} className="note-image" />
                )}

                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <small>{new Date(note.createdAt).toLocaleString()}</small>

                <div className="card-actions">
                  <button className="edit-btn" onClick={() => editNote(note)}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => confirmDelete(note._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;