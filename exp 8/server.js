
const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// Book collection
let books = [
    { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
    { id: 2, title: "Wings of Fire", author: "A.P.J. Abdul Kalam" }
];

// READ - Get all books
app.get('/books', (req, res) => {
    res.json(books);
});

// CREATE - Add a new book
app.post('/books', (req, res) => {
    const newBook = {
        id: Date.now(),
        title: req.body.title,
        author: req.body.author
    };

    books.push(newBook);
    res.json(newBook);
});

// UPDATE - Update book details
app.put('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    book.title = req.body.title;
    book.author = req.body.author;

    res.json(book);
});

// DELETE - Delete a book
app.delete('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    books = books.filter(b => b.id !== id);

    res.json({
        message: "Book deleted successfully"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
