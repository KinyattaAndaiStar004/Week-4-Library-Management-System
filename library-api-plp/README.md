# Library Management System API

A RESTful Library Management System API built with **NestJS, TypeScript, PostgreSQL and Prisma ORM**. The system provides book and genre management, user authentication, role-based access control, search and pagination.

## Features

- **User Authentication:** User registration and login using JWT authentication.
- **Role-Based Access Control:** Separate permissions for ordinary users (USER) and librarians (LIBRARIAN).
- **Book Management:** Create, retrieve, update and delete books.
- **Genre Management:** Create, retrieve, update and delete book genres.
- **Search and Filtering:** Search books and filter them by genre.
- **Pagination:** Retrieve books in manageable pages.
- **Database Management:** PostgreSQL database managed using Prisma ORM.
- **Password Security:** Passwords are hashed using bcrypt before storage.

## Technologies Used

| Technology | Purpose |
|---|---|
| NestJS | Backend framework |
| TypeScript | Programming language |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and management |
| JWT | Authentication |
| bcrypt | Password hashing |
| class-validator | Request validation |
| Postman | API testing |

## Project Structure

```text
library-api-plp/
├── docs/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── auth/
│   ├── books/
│   ├── genres/
│   ├── prisma/
│   ├── users/
│   ├── app.module.ts
│   └── main.ts
├── test/
├── .env.example
├── .gitignore
├── package.json
├── prisma.config.ts
└── README.md
```

## Prerequisites

Before running the project, install:

- Node.js (LTS version)
- npm
- PostgreSQL database (local or hosted)
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd library-api-plp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a template.

Configure the following variables:

```env
DATABASE_URL="YOUR_POSTGRESQL_CONNECTION_STRING"
JWT_SECRET="YOUR_SECURE_SECRET"
JWT_EXPIRES_IN="1d"

LIBRARIAN_NAME="Library Administrator"
LIBRARIAN_EMAIL="admin@example.com"
LIBRARIAN_PASSWORD="YOUR_SECURE_PASSWORD"
```

Replace the placeholder values with your own database connection details and secure credentials.

**Never commit your actual `.env` file or database credentials to GitHub.**

### 4. Set up the database

For a new database, synchronize the database schema using:

```bash
npx prisma db push
```

Generate the Prisma Client:

```bash
npx prisma generate
```

### 5. Seed the database

```bash
npx prisma db seed
```

The seed script creates or verifies the sample genres, books and librarian account.

### 6. Start the application

Development mode:

```bash
npm run start:dev
```

The API will be available at:

```text
http://localhost:3000
```

## API Endpoints

All endpoints use the base URL:

`http://localhost:3000`

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/login` | Log in a user | Public |

### Books

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/books` | Retrieve books | Public |
| GET | `/books/:id` | Retrieve a specific book | Public |
| POST | `/books` | Create a book | Librarian |
| PATCH | `/books/:id` | Update a book | Librarian |
| DELETE | `/books/:id` | Delete a book | Librarian |

Book listing supports pagination, search and genre filtering.

Examples:

```text
GET /books?page=1&limit=10
GET /books?search=Clean
GET /books?genreId=1
```

### Genres

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/genres` | Retrieve all genres | Public |
| GET | `/genres/:id` | Retrieve a specific genre | Public |
| POST | `/genres` | Create a genre | Librarian |
| PATCH | `/genres/:id` | Update a genre | Librarian |
| DELETE | `/genres/:id` | Delete a genre | Librarian |

## Authentication and Authorization

The system uses JSON Web Tokens (JWT) to authenticate users.

After successful registration or login, the API returns an access token.

To access protected endpoints:

1. Log in using `/auth/login`.
2. Copy the returned access token.
3. Open the Authorization tab in Postman.
4. Select **Bearer Token**.
5. Paste the access token.

### User Roles

| Role | Permissions |
|---|---|
| USER | Register, log in and access public endpoints |
| LIBRARIAN | Access public endpoints and perform book and genre management operations |

Unauthorized requests return HTTP `401`, while authenticated users without the required role receive HTTP `403`.

## Testing

The API can be tested using Postman or cURL.

Build the application:

```bash
npm run build
```

Run unit tests:

```bash
npm run test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

## HTTP Response Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Bad request or validation error |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |

## Author

Developed as a Library Management System API project.

## License

This project is available for educational and learning purposes.
