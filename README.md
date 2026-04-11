# Name Classification API

Single-endpoint Node.js API that calls the Genderize service, processes the response, and returns a structured classification result.

## Base URL

`GET /api/classify?name={name}`

## Features

- Calls the external Genderize API with the provided `name` query parameter
- Returns `gender`, `probability`, and `count` as `sample_size`
- Computes `is_confident` when `probability >= 0.7` and `sample_size >= 100`
- Generates `processed_at` dynamically on every request in UTC ISO 8601 format
- Enables CORS for all origins
- Uses rate limiting to protect the endpoint from abuse

## Response Format

### Success

```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 1,
    "sample_size": 2692560,
    "is_confident": true,
    "processed_at": "2026-04-10T19:47:08.225Z"
  }
}
```

### Errors

```json
{ "status": "error", "message": "<error message>" }
```

Supported error cases:

- `400 Bad Request` when `name` is missing or empty
- `422 Unprocessable Entity` when `name` is not a string
- `502 Bad Gateway` when the upstream Genderize API fails
- `500 Internal Server Error` for unexpected server issues

If Genderize returns `gender: null` or `count: 0`, the API responds with:

```json
{ "status": "error", "message": "No prediction available for the provided name" }
```

## Run Locally

```bash
npm install
npm start
```

The server listens on `PORT` from the environment, or defaults to `5000`.

## Environment Variables

- `PORT` - Optional port number for the server

## Example Request

```bash
curl "https://airtable-classify.vercel.app/api/classify?name=john"
```

## Notes

- The endpoint is designed for multiple requests and includes rate limiting.
- `processed_at` is generated at runtime and is never hardcoded.# HNG Backend API Integration (Stage 0)

A simple Express API that classifies a name using the Genderize API.

## Base URL

```
https://airtable-classify.vercel.app
```

## Endpoint

### GET /api/classify?name={name}

Calls `https://api.genderize.io` and returns a processed response.

### Success Response (200)

```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-01T12:00:00.000Z"
  }
}
```

### Error Responses

- `400` for missing or empty `name`
- `422` when `name` is not a string
- `422` when Genderize has no prediction (`gender: null` or `count: 0`)
- `502` for upstream API failure
- `500` for internal server errors

All errors use:

```json
{
  "status": "error",
  "message": "<error message>"
}
```

## How to run

1. Install dependencies:

```bash
npm install
```

2. Start in development mode:

```bash
npm run dev
```

Or start in production mode:

```bash
npm start
```

## Notes

- CORS is enabled with `Access-Control-Allow-Origin: *`.
- `processed_at` is generated dynamically for every request in UTC ISO 8601 format.
- Confidence rule:

`is_confident = (probability >= 0.7) && (sample_size >= 100)`
