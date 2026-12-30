# Express Book Reviews

## Run the API

```bash
npm install
npm start
```

The API listens on port 5000 by default. Set `PORT` to change it and set
`SESSION_SECRET` to a private value before deploying. The included book and
user data is stored in memory and resets when the server restarts; this project
is a learning demo, not a production authentication service.

The public book list and ISBN/author/title searches use Axios to retrieve data
from the catalog router at `/internal/books`. Set `BOOKS_API_URL` to use a
compatible catalog service at a different URL. Missing books return `404`;
catalog service failures return `502`.

## Endpoints

- `GET /` — list books
- `GET /isbn/:isbn` — book by ISBN
- `GET /author/:author` — books by author
- `GET /title/:title` — books by title
- `GET /review/:isbn` — reviews for a book
- `POST /register` — register with `{"username":"...","password":"..."}`
- `POST /customer/login` — login with the same JSON fields
- `PUT /customer/auth/review/:isbn` — add/update your review with `{"review":"..."}`
- `DELETE /customer/auth/review/:isbn` — delete your own review

Use the session cookie returned by login when calling the authenticated review
routes.