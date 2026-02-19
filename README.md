# Docker REST API

A simple Node.js Express REST API for managing a list of cats, using MongoDB as a database.

## Features

- **Get all cats**: `GET /`
- **Add a cat**: `POST /` (body: `{ "name": "string", "age": "string" }`)
- **Delete a cat**: `DELETE /:id`

## Requirements

- Node.js
- MongoDB (running locally on `mongodb://127.0.0.1:27017/cat`)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   node src/main.js
   ```

The server will be available at `http://localhost:3000`.
