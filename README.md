# Home Services Booking Platform

A MERN stack application for booking home services.

## Prerequisites

Before running this application, ensure you have the following installed:
1.  **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2.  **MongoDB** (Local or Atlas) - [Download here](https://www.mongodb.com/try/download/community)

## Installation

### 1. Backend Setup (Server)

Open a terminal and navigate to the `server` directory:

```bash
cd server
npm install
```

### 2. Frontend Setup (Client)

Open a new terminal and navigate to the `client` directory:

```bash
cd client
npm install
```

## Configuration

The backend requires environment variables. A `server/.env` file has been created with default values:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/home-services
JWT_SECRET=secret
```

If you are using MongoDB Atlas or a different local port, update `MONGO_URI` accordingly.

## Running the Application

### 1. Start the Backend

In the `server` directory terminal:

```bash
npm run dev
```
You should see: `Server running on port 5000` and `MongoDB Connected`.

### 2. Start the Frontend

In the `client` directory terminal:

```bash
npm run dev
```
This will start the Vite development server (usually at `http://localhost:5173`).

## Usage Guide

1.  **Open the App**: Navigate to `http://localhost:5173` in your browser.
2.  **Register**: Create a new account.
3.  **Admin Access**:
    -   Use the **Seeder Script** to import default users (including Admin).
    -   **Default Admin**: `admin@example.com` / `password123`
    -   Once logged in as Admin, go to `/admin` to manage services.
4.  **Booking**:
    -   As a user, select a service and book it.
    -   Go to "My Bookings" to see status.

## Project Structure

-   `server/`: Node.js + Express API
-   `client/`: React + Vite Frontend

## Testing

I have included automated testing suites for both backend and frontend.

### Running Backend Tests
```bash
cd server
npm test
```
This runs Jest to test the API endpoints.

### Running Frontend Tests
```bash
cd client
npm test
```
This runs Vitest to test the React components.

## Running with Docker (Recommended)

Since this environment has Docker installed, you can run the entire application with a single command:

```bash
docker-compose up -d --build
```

This will start:
-   MongoDB (Port 27017)
-   Backend Server (Port 5000)
-   Frontend Client (Port 5173)

Access the application at `http://localhost:5173`.

### Seeding Data (Admin User)

To import default data (including an Admin user), run the following command while the containers are running:

```bash
docker-compose exec server npm run data:import
```

This will reset the database and create:
-   **Admin**: `admin@example.com` / `password123`
-   **Staff**: `staff@example.com` / `password123`
-   **User**: `user@example.com` / `password123`
