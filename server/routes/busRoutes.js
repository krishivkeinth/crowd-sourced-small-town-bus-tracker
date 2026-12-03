
import express from "express";
import { buses } from "../data/seedData.js";

const router = express.Router();

// Get all buses
router.get("/", (req, res) => {
  res.json({
    count: buses.length,
    buses
  });
});

// Get one bus by bus code
router.get("/:busCode", (req, res) => {
  const bus = buses.find(
    (item) => item.busCode === req.params.busCode
  );

  if (!bus) {
    return res.status(404).json({ message: "Bus not found" });
  }

  res.json(bus);
});

export default router;
