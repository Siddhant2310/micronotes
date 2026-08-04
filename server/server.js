const express = require('express');
const cors = require('cors');

// Create the Express application instance
const app = express();

// Set the port for the server, using the environment variable if available
const PORT = process.env.PORT || 5000;

// Store notes in memory using a simple array and a growing id counter
let notes = [];
let nextId = 1;

// Enable Cross-Origin Resource Sharing for the frontend
app.use(cors());

// Parse JSON bodies from incoming requests
app.use(express.json());

// Return all notes from the in-memory array
app.get('/api/notes', async (req, res) => {
  try {
    // Send the array back to the client as JSON
    res.json(notes);
  } catch (error) {
    // Log any unexpected error and return a server error response
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Failed to fetch notes' });
  }
});

// Create a new note and save it in memory
app.post('/api/notes', async (req, res) => {
  try {
    // Read the title and content from the request body
    const { title, content } = req.body;

    // Reject empty titles before saving anything
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }

    // Build a new note object with an id, title, content, and timestamp
    const newNote = {
      id: nextId,
      title: title.trim(),
      content: content ? content.trim() : '',
      createdAt: new Date().toISOString()
    };

    // Save the new note into the array and increase the id counter
    notes.push(newNote);
    nextId += 1;

    // Return the created note with a 201 status code
    res.status(201).json(newNote);
  } catch (error) {
    // Log any unexpected error and return a server error response
    console.error('Error creating note:', error);
    res.status(500).json({ message: 'Failed to create note' });
  }
});

// Start the server and listen for incoming requests
app.listen(PORT, () => {
  // Log the server URL for easy access in the terminal
  console.log(`Server running on port ${PORT}`);
});
