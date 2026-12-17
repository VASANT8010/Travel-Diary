import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";

import { checkJWT } from "./middlewares/jwt.js";

import { getHome, getHealth } from "./controllers/health.js";

import { postSignup, postLogin } from "./controllers/auth.js";

import {
  getTours,
  postTour,
  putTours,
  getTourById,
  deleteTour,
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} from "./controllers/tours.js";

import ImageKit from "@imagekit/nodejs";

import { getUser, updateUser } from "./controllers/user.js";

dotenv.config();

const app = express();


app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://travel-diary-assignment-1.onrender.com",
    ],
    credentials: true,
  })
);

app.use(express.json());

const PORT = process.env.PORT || 8080;

const client = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});




app.get("/", getHome);

app.get("/auth", checkJWT, (req, res) => {
  const authenticationParameters =
    client.helper.getAuthenticationParameters();

  res.send({ ...authenticationParameters, publicKey: process.env.IMAGEKIT_PUBLIC_KEY });
});

app.get("/health", getHealth);

app.post("/signup", postSignup);

app.post("/login", postLogin);

app.post("/tours", checkJWT, postTour);

app.get("/tours", checkJWT, getTours);

app.put("/tours/:id", checkJWT, putTours);

app.get("/tours/:id", checkJWT, getTourById);

app.delete("/tours/:id", checkJWT, deleteTour);

app.post("/wishlist/:id", checkJWT, addToWishlist);

app.delete("/wishlist/:id", checkJWT, removeFromWishlist);

app.get("/wishlist", checkJWT, getWishlist);

app.get("/user", checkJWT, getUser);

app.put("/user", checkJWT, updateUser);



// Catch unexpected errors and reply with JSON
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: "Something went wrong" });
});

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});