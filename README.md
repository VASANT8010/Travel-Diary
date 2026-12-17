# Travel Diary

A MERN web app where travellers record their trips (cities, dates, story and photos) and look back on them later.

## Features
- Sign up and log in with JWT authentication; passwords are hashed with bcrypt
- Add, view, edit and delete your trips
- Upload trip photos (stored on ImageKit)
- Mark favourite trips in a wishlist
- View and edit your profile

## Technologies
- **Frontend:** React, Vite, React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Other:** ImageKit, JSON Web Tokens, bcryptjs

## Architecture
React app -> Express REST API -> MongoDB (photos are uploaded to ImageKit)

```
client/src/views        pages
client/src/components   reusable UI
server/controllers      request logic
server/models           User and Tour schemas
server/middlewares      JWT check
```

## Installation
Requirements: Node.js 22 or newer, a MongoDB database and a free ImageKit account.

```bash
git clone https://github.com/VASANT8010/Travel-Diary.git
cd Travel-Diary

# Backend
cd server
npm install
cp .env.example .env    # then fill in your values
npm start

# Frontend (new terminal, from the project folder)
cd client
npm install
cp .env.example .env
npm run dev
```
Open http://localhost:5173

## Screenshots and demonstration

### Home
![Travel Diary home page](screenshots/home.png)

### Login
![Travel Diary login page](screenshots/login.png)

### Dashboard
![Travel Diary dashboard](screenshots/dashboard.png)

### Add trip
![Travel Diary add trip page](screenshots/add-trip.png)

### Profile
![Travel Diary profile page](screenshots/profile.png)

### Public deployment

- **Application:** https://travel-diary-assignment-1.onrender.com/
- **Backend API:** https://travel-diary-assignment-server.onrender.com/
- **API health:** https://travel-diary-assignment-server.onrender.com/health

## Testing
Run `npm test` inside `server`. Six tests cover input validation, the token check, trip ownership and saving cities. They use fake database calls, so end-to-end flows need manual testing.

## Known Limitations
- The `/tours` page is a placeholder; trips are listed on the dashboard
- No search or pagination
- The login token is kept in localStorage
- Each trip card requests the wishlist separately
- Server-side validation is basic

## Code0 Usage
Code0 was used as a development assistant for these activities:

1. **Repository hygiene:** I identified committed and untracked secret/build files and updated `.gitignore` so `.env`, Vite cache, build output and editor settings are excluded.
2. **GitHub history cleanup:** I inspected branch and commit authors, then verified and safely updated the repository history so public commits are attributed to the project owner.
3. **Documentation:** I reviewed the existing README and added clearer setup, architecture, testing, limitation and demonstration sections.
4. **Project troubleshooting:** I checked the frontend and backend package scripts, environment examples and repository structure to identify the required setup steps.
5. **Submission review:** I compared the project against the assessment requirements and checked which items still needed evidence or deployment links.

Code0 suggestions were treated as recommendations: file changes, Git operations and repository states were verified locally before completion.
