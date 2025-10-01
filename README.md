# Book Shop API

Complete Node.js book shop with Express REST API and Axios client.

## Setup

```bash
npm install
npm start
```

In another terminal:
```bash
npm run client
```

## API Endpoints

### Public (Tasks 1-5)

```
GET    /books                    Get all books
GET    /books/isbn/:isbn         Get book by ISBN
GET    /books/author/:author     Get books by author
GET    /books/title/:title       Get books by title
GET    /books/review/:isbn       Get book reviews
```

### Authentication (Tasks 6-7)

```
POST   /register                 Register user
POST   /login                    Login (returns JWT)
```

Body: `{ "username": "user", "password": "pass" }`

### Protected (Tasks 8-9)

```
PUT    /auth/review/:isbn        Add/modify review
DELETE /auth/review/:isbn        Delete review
```

Header: `Authorization: Bearer <token>`

## Client Functions (Tasks 10-13)

- `getAllBooks()` - Async/await
- `searchByISBN(isbn)` - Promises
- `searchByAuthor(author)` - Async/await
- `searchByTitle(title)` - Async/await

## Testing

```bash
curl http://localhost:5000/books

curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"test"}'

curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"test"}'

curl -X PUT http://localhost:5000/auth/review/978-0-13-468599-1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"review":"Great book"}'
```

## Structure

- `server.js` - Express backend (Tasks 1-9)
- `client.js` - Axios client (Tasks 10-13)
- `package.json` - Dependencies

## Books Available

- Clean Code - Robert C. Martin (978-0-13-468599-1)
- JavaScript: The Good Parts - Douglas Crockford (978-0-596-51774-8)
- The Pragmatic Programmer - Andrew Hunt (978-0-134-68599-2)
- Design Patterns - Erich Gamma (978-0-201-63361-0)
- Learning JavaScript Design Patterns - Addy Osmani (978-1-449-35573-9)
- Clean Architecture - Robert C. Martin (978-0-132-35088-4)
- Introduction to Algorithms - Thomas H. Cormen (978-0-321-12742-6)
- You Don't Know JS - Kyle Simpson (978-1-491-95025-2)
- JavaScript Patterns - Stoyan Stefanov (978-0-596-00797-0)
