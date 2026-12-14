
import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const user = {
  id: 1,
  username: "admin",
  name: "EazyStore Admin",
  password: "password123",
  role: "ADMIN",
};

// Login endpoint
app.post("/auth/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username !== user.username ||
    password !== user.password
  ) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  const jwtToken = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    jwtToken,
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
  });
});

// JWT authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Authentication token required",
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        message: "Invalid or expired token",
      });
    }

    req.user = decoded;
    next();
  });
};

// Protected profile endpoint
app.get("/auth/profile", authenticateToken, (req, res) => {
  res.json({
    message: "Authentication successful",
    user: req.user,
  });
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Auth server running on port ${PORT}`);
});
