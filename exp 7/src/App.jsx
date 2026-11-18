
import React, { useState, useEffect } from 'react';

function App() {

    const [notes, setNotes] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('notes')) || [];
        } catch {
            return [];
        }
    });

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [editId, setEditId] = useState(null);

    // Save notes in Local Storage
    useEffect(() => {
        localStorage.setItem('notes', JSON.stringify(notes));
    }, [notes]);

    // Add or Update Note
    const saveNote = (e) => {
        e.preventDefault();

        if (title.trim() === '' || content.trim() === '') {
            alert('Please fill all fields!');
            return;
        }

        if (editId !== null) {
            setNotes(notes.map((note) =>
                note.id === editId
                    ? { ...note, title: title, content: content }
                    : note
            ));

            setEditId(null);
        } else {
            const newNote = {
                id: Date.now(),
                title: title,
                content: content
            };

            setNotes([...notes, newNote]);
        }

        setTitle('');
        setContent('');
    };

    // Edit Note
    const editNote = (note) => {
        setTitle(note.title);
        setContent(note.content);
        setEditId(note.id);
    };

    // Delete Note
    const deleteNote = (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this note?'
        );

        if (confirmDelete) {
            setNotes(notes.filter((note) => note.id !== id));

            if (editId === id) {
                setEditId(null);
                setTitle('');
                setContent('');
            }
        }
    };

    // Cancel Editing
    const cancelEdit = () => {
        setEditId(null);
        setTitle('');
        setContent('');
    };

    return (
        <div className="app">

            <header>
                <h1>My Notes</h1>
                <p>Write your thoughts, save your ideas!</p>
            </header>

            <div className="container">

                <form onSubmit={saveNote} className="note-form">

                    <h2>
                        {editId !== null ? 'Update Note' : 'Add New Note'}
                    </h2>

                    <input
                        type="text"
                        placeholder="Enter note title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <textarea
                        placeholder="Write your note here..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows="4"
                    />

                    <button type="submit">
                        {editId !== null ? 'Update Note' : 'Add Note'}
                    </button>

                    {editId !== null && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={cancelEdit}
                        >
                            Cancel
                        </button>
                    )}

                </form>

                <h2 className="notes-heading">
                    Your Notes ({notes.length})
                </h2>

                <div className="notes-list">

                    {notes.length === 0 ? (
                        <p className="empty">
                            No notes available. Add your first note!
                        </p>
                    ) : (

                        notes.map((note) => (

                            <div className="note-card" key={note.id}>

                                <h3>{note.title}</h3>

                                <p>{note.content}</p>

                                <div className="actions">

                                    <button
                                        className="edit-btn"
                                        onClick={() => editNote(note)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteNote(note.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))
                    )}

                </div>

            </div>

            <footer>
                <p>Made with React.js | My Notes App</p>
            </footer>

        </div>
    );
}

export default App;
