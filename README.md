# HNG Backend Wizards - Stage 0 Task

This is a simple RESTful API endpoint that returns profile information along with a dynamic cat fact fetched from an external API.

## Features

- GET endpoint at `/me`
- Returns JSON response with user profile, timestamp, and random cat fact
- Integrates with Cat Facts API (https://catfact.ninja/)
- Handles API failures gracefully
- Includes CORS headers

## Setup Instructions

### Prerequisites

- Node.js (version 14 or higher)
- npm

### Installation

1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   cd hng-task0
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update your personal information in `app.js`:
   - Replace `"macruben03@gmail.com"` with your actual email
   - Replace `"Michael Akinwumi"` with Michael Akinwumi
   - Replace `"Node.js/Express"` with your backend stack

### Running Locally

1. Start the server:
   ```bash
   npm start
   ```

2. The server will run on `http://localhost:3000`

3. Test the endpoint:
   ```bash
   curl http://localhost:3000/me
   ```

## API Endpoint

### GET /me

Returns a JSON response with the following structure:

```json
{
  "status": "success",
  "user": {
    "email": "macruben03@gmail.com",
    "name": "Michael Akinwumi",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-18T12:34:56.789Z",
  "fact": "Cats have over 20 muscles that control their ears."
}
```

## Environment Variables

No environment variables are required for basic functionality. However, you can set `PORT` to change the default port (3000).

## Dependencies

- `express`: Web framework for Node.js
- `axios`: HTTP client for making requests to the Cat Facts API

## Hosting

This API can be hosted on platforms like Railway, Heroku, AWS, or similar. Make sure to update the user information before deploying.

## Testing

Test the endpoint by making a GET request to `/me`. Ensure:
- Response status is 200 OK
- Content-Type is application/json
- All required fields are present
- Timestamp updates with each request
- Cat fact is fetched dynamically

## License

ISC