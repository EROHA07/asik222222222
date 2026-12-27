# Assignment 2 — Web Application Architecture with Express

**Student:** Nassypkeliyev Yerassyl  
**Group:** SE2538  
**Last digit of Student ID / Variant:** 2  
**Resource:** Movies (`/api/movies`)  
**Filter:** `genre`

## Description
A REST-style Movies API rebuilt from Assignment 1 using Express 5 and MVC. Records are stored in `data/movies.json`.

Movie fields: `title` (non-empty string), `genre` (non-empty string), `year` (integer from 1888 to the current year), `rating` (number from 0 to 10). The server generates `id`, `createdAt` and `updatedAt`.

## Install and run
Requires Node.js 22+ and npm.

```bash
npm install
npm start
```
Development mode: `npm run dev`. Default port is 3000; `PORT` can override it.

## Endpoints
| Method | URL | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/api/movies` | List movies |
| GET | `/api/movies?genre=Sci-Fi` | Filter by genre (case-insensitive exact match) |
| GET | `/api/movies/:id` | Get one movie |
| POST | `/api/movies` | Create movie |
| PUT | `/api/movies/:id` | Replace editable fields |
| PATCH | `/api/movies/:id` | Update submitted fields |
| DELETE | `/api/movies/:id` | Delete movie |

POST and PUT body example:
```json
{"title":"Arrival","genre":"Sci-Fi","year":2016,"rating":7.9}
```
PATCH body example: `{"rating":8.1}`.

## MVC architecture
Request ID middleware creates an ID and returns it in `X-Request-Id`. Logger records method, URL, status and duration. `express.json()` parses JSON bodies. The router connects paths to controller functions. Controllers read request data and call the model; the model validates data and reads or writes the JSON file. Controllers send JSON responses. Unknown routes use the not-found middleware and errors reach the centralized error handler.

## What Express replaced from Assignment 1
1. Express routing and `express.Router()` replace manual route matching in `router.js`.
2. `express.json()` replaces manual request-stream parsing in `utils.js`.
3. `res.status()` and `res.json()` replace manual `writeHead()` and `end()` response construction.
4. Middleware replaces manually running request logging and processing inside `http.createServer()`.
5. Express 5 forwards errors thrown by async route handlers to the centralized error handler.

## Project structure
`src/app.js`, `src/server.js`, `src/routes/`, `src/controllers/`, `src/models/`, `src/middleware/`, `data/movies.json`, `postman/assignment2.postman_collection.json`.

## AI usage statement
OpenAI ChatGPT was used to help create and review the project structure, implementation, README and Postman collection. The student should run, test, understand and be able to explain the submitted code.

## Git reminder
Create at least five meaningful commits during development. Do not create empty commits just to reach the required number. Submit the GitHub repository link and a ZIP without `node_modules` to Moodle.
