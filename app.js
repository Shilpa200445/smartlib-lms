const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Home route with EJS
app.get('/', (req, res) => {
  res.render('home');
});


// View all books
app.get('/books', (req, res) => {
  const query = 'SELECT * FROM books';
  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      res.send('Error retrieving books');
    } else {
      res.render('books', { books: results });
    }
  });
});
// Add Book Form Page
app.get('/add-book', (req, res) => {
  res.render('add-book');
});

// Handle Form Submission
app.post('/add-book', (req, res) => {
  const { title, author, publisher, quantity } = req.body;
  const query = 'INSERT INTO books (title, author, publisher, quantity) VALUES (?, ?, ?, ?)';
  db.query(query, [title, author, publisher, quantity], (err, result) => {
    if (err) {
      console.error(err);
      res.send('Error adding book');
    } else {
      res.redirect('/books');
    }
  });
});

// View all members
app.get('/members', (req, res) => {
  const query = 'SELECT * FROM members';
  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      res.send('Error retrieving members');
    } else {
      res.render('members', { members: results });
    }
  });
});

// Add Member Form
app.get('/add-member', (req, res) => {
  res.render('add-member');
});

// Handle Add Member Form
app.post('/add-member', (req, res) => {
  const { name, email, phone } = req.body;
  const query = 'INSERT INTO members (name, email, phone) VALUES (?, ?, ?)';
  db.query(query, [name, email, phone], (err, result) => {
    if (err) {
      console.error(err);
      res.send('Error adding member');
    } else {
      res.redirect('/members');
    }
  });
});

// Show Issue Book Form
app.get('/issue-book', (req, res) => {
  const getBooks = 'SELECT * FROM books';
  const getMembers = 'SELECT * FROM members';

  db.query(getBooks, (err, bookResults) => {
    if (err) return res.send('Error loading books');

    db.query(getMembers, (err, memberResults) => {
      if (err) return res.send('Error loading members');

      res.render('issue-book', {
        books: bookResults,
        members: memberResults
      });
    });
  });
});

app.post('/issue-book', (req, res) => {
  const { book_id, member_id, issue_date } = req.body;

  const issueQuery = 'INSERT INTO issues (book_id, member_id, issue_date, status) VALUES (?, ?, ?, "Issued")';
  const updateBookQty = 'UPDATE books SET quantity = quantity - 1 WHERE id = ? AND quantity > 0';

  db.query(updateBookQty, [book_id], (err, result) => {
    if (err) return res.send('Error updating book quantity');

    db.query(issueQuery, [book_id, member_id, issue_date], (err, result) => {
      if (err) {
        console.error(err);
        res.send('Error issuing book');
      } else {
        res.redirect('/issues');
      }
    });
  });
});


// View Issued Books
app.get('/issues', (req, res) => {
  const query = `
    SELECT issues.id, books.title, members.name, issues.issue_date, issues.return_date, issues.status
    FROM issues
    JOIN books ON issues.book_id = books.id
    JOIN members ON issues.member_id = members.id
  `;
  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      res.send('Error retrieving issues');
    } else {
      res.render('issues', { issues: results });
    }
  });
});

app.post('/return-book/:id', (req, res) => {
  const issueId = req.params.id;
  const returnDate = new Date().toISOString().split('T')[0];

  // Get the book_id first to update quantity
  const getBookId = 'SELECT book_id FROM issues WHERE id = ?';

  db.query(getBookId, [issueId], (err, result) => {
    if (err) return res.send('Error retrieving issue');

    const bookId = result[0].book_id;

    const updateIssue = `
      UPDATE issues
      SET status = 'Returned', return_date = ?
      WHERE id = ?
    `;

    const updateBookQty = `
      UPDATE books
      SET quantity = quantity + 1
      WHERE id = ?
    `;

    db.query(updateIssue, [returnDate, issueId], (err, result) => {
      if (err) return res.send('Error updating issue status');

      db.query(updateBookQty, [bookId], (err, result) => {
        if (err) return res.send('Error updating book quantity');

        res.redirect('/issues');
      });
    });
  });
});



// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
