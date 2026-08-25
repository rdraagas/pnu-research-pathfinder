import "dotenv/config";
import express from "express";
import cors from "cors";
import analyzeRoutes from "./routes/analyze.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.get("/api/health", (_req, res) => {
    res.json({
        status: "ok",
        service: "pnu-research-pathfinder-api",
    });
});

app.use("/api/analyze", analyzeRoutes);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});