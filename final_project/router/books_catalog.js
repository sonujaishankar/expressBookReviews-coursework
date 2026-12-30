const express = require('express');
const books = require('./booksdb.js');

const catalog = express.Router();

catalog.get('/', (req, res) => {
  return res.status(200).json(books);
});

catalog.get('/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  if (!book) {
    return res.status(404).json({ message: 'Book not found.' });
  }
  return res.status(200).json(book);
});

catalog.get('/author/:author', (req, res) => {
  const author = req.params.author.toLocaleLowerCase();
  const matches = Object.fromEntries(
    Object.entries(books).filter(([, book]) =>
      book.author.toLocaleLowerCase() === author
    )
  );
  if (Object.keys(matches).length === 0) {
    return res.status(404).json({ message: 'No books found for that author.' });
  }
  return res.status(200).json(matches);
});

catalog.get('/title/:title', (req, res) => {
  const title = req.params.title.toLocaleLowerCase();
  const matches = Object.fromEntries(
    Object.entries(books).filter(([, book]) =>
      book.title.toLocaleLowerCase() === title
    )
  );
  if (Object.keys(matches).length === 0) {
    return res.status(404).json({ message: 'No books found with that title.' });
  }
  return res.status(200).json(matches);
});

module.exports = catalog;
