import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const getHome = (req, res) => {
  res.json({
    message: 'Welcome to the Tiny Tours API',
  });
};

const getHealth = (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'OK' : 'DATABASE_UNAVAILABLE',
    message: databaseConnected ? 'Server is healthy' : 'Database is not connected',
  });
}
export { getHome, getHealth };