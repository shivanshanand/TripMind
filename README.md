# TripMind AI

TripMind AI is a full-stack travel assistant that turns uploaded travel documents into personalized, day-by-day itineraries.
Users can upload flight tickets, hotel bookings, or travel PDFs, have the app extract trip details with OCR and AI, then generate a shareable travel plan with food, tips, and place recommendations.

## What It Does

- Upload a travel document and extract trip details automatically.
- Generate a personalized itinerary from user preferences like budget, duration, interests, and travel style.
- Share completed itineraries with a public link.
- View a dashboard of saved trips and regenerate plans as needed.
- Show dedicated loading, success, and error states throughout the user flow.

## Tech Stack

### Client

- React 19
- Vite
- React Router
- Axios
- Tailwind CSS
- Framer Motion
- React Hot Toast

### Server

- Node.js
- Express
- MongoDB with Mongoose
- Multer for uploads
- Tesseract.js and pdf-parse for document extraction
- Groq SDK for itinerary generation
- JSON Web Tokens for authentication

## Project Structure

```text
tripmind-ai/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
└── server/
	└── src/
		├── config/
		├── controllers/
		├── middleware/
		├── models/
		├── routes/
		├── services/
		├── utils/
		└── validators/
```

## Features

### Travel Document Intelligence

- Upload flight tickets, hotel confirmations, receipts, or screenshots.
- Extract structured trip data from images and PDFs.
- Store the original upload and extracted travel metadata.

### AI Itinerary Generation

- Generate a complete itinerary from trip details and user preferences.
- Tailor plans around budget, travel duration, interests, and stay area.
- Produce a clean, day-wise travel plan with summary, food, tips, and highlights.

### Sharing and Dashboard

- Save trips under the authenticated user.
- Open completed itineraries through a public share route.
- View recent trips from the dashboard.

## API Overview

The server exposes these main routes under `/api`:

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`
- `POST /upload`
- `GET /trips`
- `GET /trips/:id`
- `POST /trips/:id/generate`
- `GET /trips/share/:shareId`

## Environment Variables

Create `.env` files in both `client/` and `server/`.

### Server `.env`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Client `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Local Setup

### 1. Install dependencies

From the project root:

```bash
cd client
npm install

cd ../server
npm install
```

### 2. Start MongoDB

Make sure MongoDB is running locally or use a cloud MongoDB connection string in `server/.env`.

### 3. Start the server

```bash
cd server
npm run dev
```

The API runs on port `5000` by default.

### 4. Start the client

In a second terminal:

```bash
cd client
npm run dev
```

The frontend runs on port `5173` by default.

## Available Scripts

### Client

- `npm run dev` - start the Vite development server.
- `npm run build` - build the production frontend.
- `npm run preview` - preview the production build locally.
- `npm run lint` - run the ESLint checks.

### Server

- `npm run dev` - start the API with nodemon.
- `npm start` - start the API with Node.js.

## How The Flow Works

1. A user signs up or logs in.
2. The user uploads a travel document.
3. The server extracts text using OCR / PDF parsing.
4. Groq-powered AI converts extracted trip details into structured JSON.
5. The user adds preferences and generates the final itinerary.
6. The completed itinerary can be shared publicly through a share link.

## Notes

- The app expects `VITE_API_URL` to point to the Express API.
- Upload handling supports file-based inputs through Multer.
- Shared itineraries are public, while user dashboards remain protected.
- The frontend uses toast notifications and dedicated loading states for a smoother production feel.

## Troubleshooting

- If login or upload requests fail, confirm the client and server URLs match the CORS settings.
- If AI generation fails, confirm `GROQ_API_KEY` is present and valid.
- If MongoDB connection fails, check `MONGO_URI` and ensure the database is reachable.
- If uploads fail silently, verify the server has write access to the upload directories.

## License

No license has been specified for this repository.
