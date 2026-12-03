
import express from "express";
import { routes, buses } from "../data/seedData.js";

const router = express.Router();

// Get all routes with their bus details
router.get("/", (req, res) => {
  const result = routes.map((route) => ({
    ...route,
    assignedBus: buses.find(
      (bus) => bus.busCode === route.assignedBus
    )
  }));

  res.json({
    count: result.length,
    routes: result
  });
});

// Get one route by route code
router.get("/:routeCode", (req, res) => {
  const route = routes.find(
    (item) => item.routeCode === req.params.routeCode
  );

  if (!route) {
    return res.status(404).json({ message: "Route not found" });
  }

  const bus = buses.find(
    (item) => item.busCode === route.assignedBus
  );

  res.json({ ...route, assignedBus: bus });
});

export default router;
