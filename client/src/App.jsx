import { useEffect, useState } from 'react';
import './App.css';

// Define the main application component
function App() {
  // Store the list of notes in state
  const [notes, setNotes] = useState([]);

  // Store the input values for the new note form
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Load notes from the backend when the page first opens
  useEffect(() => {
    const loadNotes = async () => {
      try {
        // Request the notes from the Express server
        const response = await fetch('http://localhost:5000/api/notes');

        // Convert the response into JavaScript data
        const data = await response.json();

        // Save the notes into state so they appear in the UI
        setNotes(data);
      } catch (error) {
        // Log any request problem to the console
        console.error('Error fetching notes:', error);
      }
    };

    // Run the loading function once when the component mounts
    loadNotes();
  }, []);

  // Handle the form submission for creating a new note
  const handleAddNote = async (event) => {
    event.preventDefault();

    // Prevent empty titles from being submitted
    if (!title.trim()) {
      alert('Please enter a title.');
      return;
    }

    try {
      // Send the new note to the server using a POST request
      const response = await fetch('http://localhost:5000/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), content: content.trim() })
      });

      // Convert the response into JavaScript data
      const newNote = await response.json();

      // Add the new note to the top of the list immediately
      setNotes((prevNotes) => [newNote, ...prevNotes]);

      // Clear the form fields after a successful save
      setTitle('');
      setContent('');
    } catch (error) {
      // Log any problem while saving the note
      console.error('Error adding note:', error);
    }
  };

  // Return the UI for the page
  return (
    <div className="app-shell">
      <div className="card">
        <h1>MicroNotes</h1>
        <p className="subtitle">Write quick notes and keep them close by.</p>

        <form className="note-form" onSubmit={handleAddNote}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />

          <button type="submit">Add Note</button>
        </form>

        <div className="notes-list">
          {notes.length === 0 ? (
            <p className="empty-state">No notes yet. Add your first one above.</p>
          ) : (
            notes.map((note) => (
              <article key={note.id} className="note-card">
                <div className="note-header">
                  <h2>{note.title}</h2>
                  <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                </div>
                <p>{note.content}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
