import {useEffect, useState} from 'react';

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
      fetch('http://localhost:3001/api/notes')
        .then((res) => res.json())
        .then((data) => setNotes(data))
  }, []);

  const addNote = async () => {
    const res = await fetch('http://localhost:3001/api/notes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: input }),
    });
    
    const newNote = await res.json();
    setNotes([...notes, newNote]);
    setInput('');
  }

  const deleteNote = async (id) => { 
    await fetch(`http://localhost:3001/api/notes/${id}`, {method : 'DELETE'});
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div>
      <h1>Notes</h1>

      <input
        value = {input}
        onChange={(e) => setInput(e.target.value)}
        placeholder = "Write note"
      />
      <button onClick={addNote}>Add Note</button>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.text}{" "}
            <button onClick={() => deleteNote(note.id)}>Delete</button>
            </li>
        ))}
      </ul>


    </div>
  );
}
export default App