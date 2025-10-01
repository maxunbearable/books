const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const SECRET_KEY = 'bookshop-secret-key';

app.use(bodyParser.json());

let books = {
  "978-0-13-468599-1": {
    isbn: "978-0-13-468599-1",
    title: "Clean Code",
    author: "Robert C. Martin",
    reviews: {}
  },
  "978-0-596-51774-8": {
    isbn: "978-0-596-51774-8",
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    reviews: {}
  },
  "978-0-134-68599-2": {
    isbn: "978-0-134-68599-2",
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    reviews: {}
  },
  "978-0-201-63361-0": {
    isbn: "978-0-201-63361-0",
    title: "Design Patterns",
    author: "Erich Gamma",
    reviews: {}
  },
  "978-1-449-35573-9": {
    isbn: "978-1-449-35573-9",
    title: "Learning JavaScript Design Patterns",
    author: "Addy Osmani",
    reviews: {}
  },
  "978-0-132-35088-4": {
    isbn: "978-0-132-35088-4",
    title: "Clean Architecture",
    author: "Robert C. Martin",
    reviews: {}
  },
  "978-0-321-12742-6": {
    isbn: "978-0-321-12742-6",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    reviews: {}
  },
  "978-1-491-95025-2": {
    isbn: "978-1-491-95025-2",
    title: "You Don't Know JS",
    author: "Kyle Simpson",
    reviews: {}
  },
  "978-0-596-00797-0": {
    isbn: "978-0-596-00797-0",
    title: "JavaScript Patterns",
    author: "Stoyan Stefanov",
    reviews: {}
  }
};

let users = [];

const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }
  
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
};

app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  book ? res.json(book) : res.status(404).json({ message: "Book not found" });
});

app.get('/books/author/:author', (req, res) => {
  const result = Object.values(books).filter(
    book => book.author.toLowerCase().includes(req.params.author.toLowerCase())
  );
  result.length > 0 ? res.json(result) : res.status(404).json({ message: "No books found" });
});

app.get('/books/title/:title', (req, res) => {
  const result = Object.values(books).filter(
    book => book.title.toLowerCase().includes(req.params.title.toLowerCase())
  );
  result.length > 0 ? res.json(result) : res.status(404).json({ message: "No books found" });
});

app.get('/books/review/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  book ? res.json(book.reviews) : res.status(404).json({ message: "Book not found" });
});

app.post('/register', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }
  
  if (users.find(u => u.username === username)) {
    return res.status(409).json({ message: "User already exists" });
  }
  
  users.push({ username, password });
  res.status(201).json({ message: "User registered successfully" });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  
  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ message: "Login successful", token });
});

app.put('/auth/review/:isbn', authenticateToken, (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body;
  const { username } = req.user;
  
  if (!review) {
    return res.status(400).json({ message: "Review required" });
  }
  
  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  
  book.reviews[username] = review;
  res.json({ message: "Review saved", reviews: book.reviews });
});

app.delete('/auth/review/:isbn', authenticateToken, (req, res) => {
  const { isbn } = req.params;
  const { username } = req.user;
  
  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  
  if (!book.reviews[username]) {
    return res.status(404).json({ message: "Review not found" });
  }
  
  delete book.reviews[username];
  res.json({ message: "Review deleted", reviews: book.reviews });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
