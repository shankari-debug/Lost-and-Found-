# Campus Lost & Found Portal

A full-stack web application to help college students report and find lost items on campus. Built with Node.js, Express, MongoDB, and Vanilla JS/HTML/CSS, featuring real-time private chat using Socket.IO.

## Prerequisites
- Node.js installed
- MongoDB installed locally OR a MongoDB Atlas URI

## Step-by-Step Setup Instructions

### 1. Database Setup
Ensure your local MongoDB instance is running. By default, the app tries to connect to `mongodb://127.0.0.1:27017/campus-lost-found`.

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update `MONGODB_URI` if necessary.

4. Start the backend server:
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```
   The backend should now be running on `http://localhost:5000`.

### 3. Frontend Setup
1. Open a new terminal.
2. The frontend is built with pure HTML/CSS/JS, so you do not need to install anything.
3. You can use a local static server like `live-server` or simply open `frontend/index.html` directly in your browser.
   - Using VS Code: Right-click `frontend/index.html` and select "Open with Live Server".
   - Or open the file path directly in Chrome/Edge.

## Testing the Application

1. **Register User 1:** Open `index.html`, register a new user (e.g., Alice).
2. **Post an Item:** Go to Listings, click "Post Item", and create a Lost item.
3. **Register User 2:** Open a private window or another browser, register a second user (e.g., Bob).
4. **Claim Item:** Bob sees Alice's item on the Dashboard or Listings page and clicks "Contact / Claim".
5. **Real-time Chat:** Bob is redirected to the Chat page where he can message Alice. Alice can navigate to her Chat page and reply to Bob in real-time.

## Features Included
- JWT Authentication (Login/Register)
- Password Hashing (bcrypt)
- Dashboard overview (Today, Yesterday)
- Creating and filtering Lost/Found Listings
- Real-time private messaging (Socket.IO)
- User Profile
- Responsive, modern UI
