
import express from "express";
import cors from "cors";

import routeRoutes from "./routes/routeRoutes.js";
import busRoutes from "./routes/busRoutes.js";

import reportRoutes from "./routes/reportRoutes.js"

import estimateRoutes from "./routes/estimateRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Small-Town Bus Tracker API is running!"
  });
});

app.use("/api/routes", routeRoutes);
app.use("/api/buses", busRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/estimates", estimateRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("2 demo routes and 2 demo buses loaded.");
});
