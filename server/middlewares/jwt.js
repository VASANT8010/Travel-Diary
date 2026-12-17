import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const checkJWT = (req, res, next) => {
  const { authorization } = req.headers;
  const token = authorization && authorization.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.
      JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "JWT Expired",
      data: null
    })
  }
}

export { checkJWT };