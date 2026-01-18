# Backend Server Setup

## Overview
The secure backend server reads items from `src/data/items.json` and serves them through a REST API with the following security features:

- **CORS Protection**: Only allows requests from whitelisted origins
- **Rate Limiting**: Prevents abuse with 100 requests per 15 minutes per IP
- **Input Validation**: Validates all request parameters
- **Caching Headers**: Implements cache control for performance
- **Error Handling**: Graceful error handling with proper status codes

## Installation

1. Install required dependencies:
```bash
npm install
```

2. Create a `.env` file (optional, uses defaults if not provided):
```bash
cp .env.example .env
```

## Running the Server

### Development Mode (Run both server and React app)
```bash
npm run dev
```

This runs both the backend server (port 5000) and the React app (port 3000) concurrently.

### Run Only the Backend Server
```bash
npm run server
```

The server will be available at `http://localhost:5000`

### Run Only the React Frontend
```bash
npm start
```

## Available Endpoints

### 1. Health Check
**GET** `/health`
- Returns server status
- No rate limiting applied
- Response: `{ status: 'ok', timestamp: '...' }`

### 2. Get All Items
**GET** `/api/items`
- Returns all weapons and gear from items.json
- Rate limited: 100 requests per 15 minutes per IP
- Response: `{ weapons: [...], gear: [...] }`

### 3. Get Items by Category
**GET** `/api/items/:category`
- Returns items from a specific category (e.g., weapons, gear)
- Rate limited: 100 requests per 15 minutes per IP
- Response: `{ [category]: [...] }`
- Example: `/api/items/weapons`

## Database Updates

To update items, simply edit `src/data/items.json` with your new items and restart the server. The server will automatically pick up the changes on the next request.

Example items.json structure:
```json
{
  "weapons": [
    {
      "id": "unique_id",
      "name": "Item Name",
      "type": "primary",
      "damage": 45,
      "fireRate": 10,
      "batteryCost": 20,
      "icon": "/icons/icon.svg"
    }
  ],
  "gear": [...]
}
```

## Security Features

1. **CORS**: Configure allowed origins in `.env` via `ALLOWED_ORIGINS`
2. **Rate Limiting**: Automatic rate limiting on all API endpoints
3. **Input Validation**: Category parameters are validated to prevent injection
4. **File Access**: Only serves `src/data/items.json`

## Environment Variables

- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment mode (development/production)
- `ALLOWED_ORIGINS`: Comma-separated list of allowed origins

## Troubleshooting

### CORS Errors
- Check that your frontend origin is in `ALLOWED_ORIGINS` in `.env`
- Default allows `http://localhost:3000`

### Port Already in Use
- Change PORT in `.env` or use: `PORT=5001 npm run server`

### Items Not Loading
- Verify `src/data/items.json` exists and is valid JSON
- Check server console for error messages
- Use `/health` endpoint to verify server is running
