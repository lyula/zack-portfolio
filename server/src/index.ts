import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./lib/db";
import authRoutes from "./routes/auth";
import skillsRoutes from "./routes/skills";
import toolsRoutes from "./routes/tools";
import experiencesRoutes from "./routes/experiences";
import educationRoutes from "./routes/education";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

connectDB()
  .then(() => {
    app.use("/api/auth", authRoutes);
    app.use("/api/skills", skillsRoutes);
    app.use("/api/tools", toolsRoutes);
    app.use("/api/experiences", experiencesRoutes);
    app.use("/api/education", educationRoutes);

    app.get("/", (req, res) => res.json({ ok: true }));

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to DB", err);
    process.exit(1);
  });
