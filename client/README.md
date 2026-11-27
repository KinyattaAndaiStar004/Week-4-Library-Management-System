# Library Management System – Frontend

## 1. Project Overview

The Library Management System is a web application that allows users to browse, search, filter, and view details of available books. It provides a responsive interface that communicates with a NestJS backend API.

## 2. Technologies Used

- React – Frontend user interface
- Vite – Development server and build tool
- JavaScript – Application logic
- Axios – HTTP requests to the backend
- React Router DOM – Client-side navigation
- CSS – Styling and responsive layout
- NestJS – Backend API
- PostgreSQL – Database

## 3. Features

- Book Catalog:Displays available books in a responsive grid.
- Book Search:Search for books by title or author.
- Debounced Search:Waits 500 milliseconds after typing before performing a search.
- Genre Filtering:Filter books by their genre.
- Book Details:View information about an individual book.
- Sorting:Sort books by title or author in ascending or descending order.
- oading States:Displays a loading message while books are being retrieved.
- Error Handling:Displays an error message when a request fails.
- Empty States:Informs users when no books match their search or filter.

## 4. Project Structure
client/
├── public/
├── src/
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── BookGrid.jsx
│   │   └── SearchBar.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── BookDetail.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── package.json
└── README.md
## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- A running instance of the NestJS backend
- PostgreSQL configured for the backend

### Step 1: Navigate to the frontend

bash
cd client


### Step 2: Install dependencies

bash
npm install

### Step 3: Configure environment variables

Create a `.env` file inside the `client` directory:

env
VITE_API_URL=http://localhost:3000


This specifies the URL of the backend API.

### Step 4: Start the development server
bash
npm run dev

Open the local URL displayed in your terminal, usually:

text
http://localhost:5173


## 6. Backend Integration

The frontend communicates with the NestJS backend through Axios.

The main 
# Library Management System – Frontend

## 1. Project Overview

The Library Management System is a web application that allows users to browse, search, filter, and view details of available books. It provides a responsive interface that communicates with a NestJS backend API.

## 2. Technologies Used

- React – Frontend user interface
- Vite – Development server and build tool
- JavaScript – Application logic
- Axios – HTTP requests
- React Router DOM – Client-side navigation
- CSS – Styling and responsive layout
- NestJS – Backend API
- PostgreSQL – Database

## 3. Features

- **Book Catalog:** Displays available books in a responsive grid.
- **Book Search:** Search for books by title or author.
- **Debounced Search:** Waits 500 milliseconds after typing before searching.
- **Genre Filtering:** Filter books by genre.
- **Book Details:** View information about individual books.
- **Sorting:** Sort books by title or author.
- **Loading States:** Displays a loading message while retrieving books.
- **Error Handling:** Displays an error message when a request fails.
- **Empty States:** Informs users when no books match their search or filter.

## 4. Project Structure

client/
├── public/
├── src/
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── BookGrid.jsx
│   │   └── SearchBar.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── BookDetail.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── package.json
└── README.md


## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- A running NestJS backend
- PostgreSQL configured for the backend

### Step 1: Navigate to the frontend

bash
cd client


### Step 2: Install dependencies

bash
npm install


### Step 3: Configure environment variables

Create a `.env` file inside the client directory:

env
VITE_API_URL=http://localhost:3000


### Step 4: Start the development server

bash
npm run dev


Open the local URL displayed in your terminal, usually:

http://localhost:5173

## 6. Backend Integration

The frontend communicates with the NestJS backend through Axios.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/books` | Retrieve books |
| GET | `/books?search=term` | Search books |
| GET | `/books?genreId=id` | Filter books by genre |
| GET | `/books/:id` | Retrieve individual book details |
| GET | `/genres` | Retrieve available genres |

The backend must be running for the frontend to retrieve book information.

## 7. Application Navigation

- `/` – Displays the book catalog, search bar, genre filter, and sorting options.
- `/books/:id` – Displays details of the selected book.

## 8. Production Build

Create a production build:

bash
npm run build


Preview the production build locally:

bash
npm run preview


## 9. Author

Developed as part of a Library Management System practical assignment.
API endpoints used are:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/books` | Retrieve books |
| GET | `/books?search=term` | Search books |
| GET | `/books?genreId=id` | Filter books by genre |
| GET | `/books/:id` | Retrieve individual book details |
| GET | `/genres` | Retrieve available genres |

The backend must be running for the frontend to retrieve book information.

## 7. Application Navigation

- `/` – Displays the book catalog, search bar, genre filter, and sorting options.
- `/books/:id` – Displays details of the selected book.

## 8. Production Build

To create a production build, run:

bash
npm run build


To preview the production build locally:

bash
npm run preview


## 9. Author

Developed as part of a Library Management System practical assignment.