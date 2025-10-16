# Dashboard Application

A modern dashboard application built with React frontend and Node.js backend.

## Project Structure

```
validateWebHooksData/
├── frontend/          # React frontend application
│   ├── public/
│   ├── src/
│   └── package.json
├── backend/           # Node.js backend API
│   ├── server.js
│   ├── package.json
│   └── .gitignore
└── README.md
```

## Features

### Frontend (React)
- Modern, responsive dashboard UI
- Real-time statistics display
- Activity feed
- Chart placeholders for data visualization
- Mobile-friendly design
- Clean, professional styling

### Backend (Node.js)
- RESTful API endpoints
- CORS enabled for frontend communication
- Security middleware (Helmet)
- Request logging (Morgan)
- Sample dashboard data
- Health check endpoint

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd validateWebHooksData
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

### API Endpoints

- `GET /` - API information
- `GET /api/dashboard` - Complete dashboard data
- `GET /api/stats` - Statistics data
- `GET /api/activity` - Recent activity feed
- `GET /api/charts` - Chart data
- `GET /api/health` - Health check

### Dashboard Features

- **Statistics Cards**: Display key metrics (users, revenue, orders, conversion rate)
- **Activity Feed**: Real-time activity updates
- **Chart Placeholders**: Ready for data visualization integration
- **Responsive Design**: Works on desktop and mobile devices

## Development

### Backend Development
- Uses Express.js framework
- Includes security middleware
- Environment variables support
- Development server with nodemon

### Frontend Development
- React 18 with modern hooks
- Lucide React icons
- Responsive CSS Grid layout
- Component-based architecture

## Production Build

### Frontend Build
```bash
cd frontend
npm run build
```

### Backend Production
```bash
cd backend
npm start
```

## Technologies Used

### Frontend
- React 18
- Lucide React (icons)
- CSS3 (Grid, Flexbox)
- Axios (HTTP client)

### Backend
- Node.js
- Express.js
- CORS
- Helmet (security)
- Morgan (logging)
- dotenv (environment variables)

## License

This project is licensed under the ISC License.
