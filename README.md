# SkillCrush Full-Stack Application

A full-stack web application built with React frontend and Express.js backend.

## Project Structure

```
project-root/
├── client/                       # React frontend
├── server/                       # Express backend
│   ├── routes/
│   │   └── index.js             # Main routes file
│   ├── controllers/              # Controller logic
│   │   └── index.js             # Controller entry point
│   ├── models/                   # Database models
│   │   └── index.js             # Models entry point
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── app.js                   # Express app configuration
│   ├── server.js                # Server entry point
│   └── package.json
├── .env                         # Environment variables
├── .gitignore                   # Git ignore file
├── package.json                 # Root package.json for concurrently
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

   Or install manually:
   ```bash
   # Install root dependencies
   npm install
   
   # Install server dependencies
   cd server && npm install
   
   # Install client dependencies
   cd ../client && npm install
   ```

2. **Create environment file:**
   Create a `.env` file in the root directory with the following content:
   ```
   NODE_ENV=development
   PORT=5001
   CLIENT_URL=http://localhost:3000
   API_URL=http://localhost:5001/api
   ```

## Running the Application

### Development Mode (Both Frontend and Backend)

```bash
npm start
```

This will start both the frontend (port 3000) and backend (port 5001) concurrently.

### Running Separately

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

## Available Scripts

- `npm start` - Run both frontend and backend in development mode
- `npm run server` - Run only the backend server
- `npm run client` - Run only the frontend development server
- `npm run install-all` - Install dependencies for all parts of the application
- `npm run build` - Build the frontend for production

## API Endpoints

- `GET /health` - Health check endpoint
- `GET /api` - API welcome message
- `GET /api/test` - Test endpoint

## Development

### Backend Structure

- **routes/**: Define API routes
- **controllers/**: Business logic for handling requests
- **models/**: Database models (to be configured)
- **config/**: Configuration files including database setup

### Frontend

The React frontend is located in the `client/` directory and uses:
- Vite for build tooling
- TypeScript
- Tailwind CSS for styling

## Environment Variables

Create a `.env` file in the root directory with:

```
NODE_ENV=development
PORT=5001
CLIENT_URL=http://localhost:3000
API_URL=http://localhost:5001/api
```

## Database Configuration

The database configuration is in `server/config/database.js` and will be configured later as requested.

## Contributing

1. Make sure both frontend and backend are running
2. Backend runs on port 5001
3. Frontend runs on port 3000
4. API endpoints are prefixed with `/api`

## Troubleshooting

- If port 5001 is already in use, change the PORT in your `.env` file
- Make sure all dependencies are installed with `npm run install-all`
- Check that the `.env` file exists and has the correct values 