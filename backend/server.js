const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Test endpoint
//req: info from client
//res: info from server to client
app.get('/api/test', (req, res) => {
    res.json({ message: 'Hello from the backend!' });
    });

let notes = []

// CRUD endpoints for notes
app.get('/api/notes', (req, res) => {
    res.json(notes);
    });

    // This is the logic to actually create the note (POST)
    // Create: POST
    // Read: GET
    // Update: PUT
    // Delete: DELETE
app.post('/api/notes', (req, res) => {
    const {text} = req.body;

    if (!text) {
        return res.status(400).json({ error: 'Text is required' });
    }

    const newNote = {
        id:Date.now(),
        text,
    };

    notes.push(newNote);

    res.status(201).json(newNote);
    });


app.delete('/api/notes/:id', (req, res) => {
    //convert string to number
    const id = Number(req.params.id);
    //create a new array without the note with the given id
    notes = notes.filter(note => note.id !== id);
    res.json({ success: true });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
    });
