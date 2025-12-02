import express from "express";
import cors from "cors";
import { movies } from "./movies.js";

const app = express();
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Cinema Express Service 🎬" });
});

// Get all movies
app.get("/movies", (req, res) => {
  res.json(movies);
});

// Get movie by ID
app.get("/movies/:id", (req, res) => {
  const movie = movies.find(m => m.id === Number(req.params.id));
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }
  res.json(movie);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
