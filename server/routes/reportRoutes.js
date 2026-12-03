
import express from "express";
import reports from "../data/reportData.js";
import { routes, buses } from "../data/seedData.js";

const router = express.Router();

const allowedTypes = ["BUS_AT_STOP", "BUS_PASSED"];

// Submit a passenger report
router.post("/", (req, res) => {
  try {
    const {
      busCode,
      routeCode,
      stopId,
      reportType,
      eventTime,
      reporterId
    } = req.body;

    if (!busCode || !routeCode || !stopId || !reportType) {
      return res.status(400).json({
        message: "busCode, routeCode, stopId and reportType are required."
      });
    }

    if (!allowedTypes.includes(reportType)) {
      return res.status(400).json({
        message: "reportType must be BUS_AT_STOP or BUS_PASSED."
      });
    }

    const bus = buses.find((item) => item.busCode === busCode);
    const route = routes.find((item) => item.routeCode === routeCode);

    if (!bus || !route || bus.routeCode !== routeCode ||
        route.assignedBus !== busCode) {
      return res.status(400).json({
        message: "Bus and route combination is invalid."
      });
    }

    const stop = route.stops.find((item) => item.stopId === stopId);

    if (!stop) {
      return res.status(400).json({
        message: "This stop does not belong to the selected route."
      });
    }

    const observedAt = eventTime ? new Date(eventTime) : new Date();

    if (Number.isNaN(observedAt.getTime())) {
      return res.status(400).json({
        message: "eventTime must be a valid date and time."
      });
    }

    const report = {
      reportId: `REP-${Date.now()}`,
      busCode,
      routeCode,
      stopId,
      stopName: stop.name,
      reportType,
      reporterId: reporterId || "anonymous",
      eventTime: observedAt.toISOString(),
      receivedAt: new Date().toISOString()
    };

    reports.push(report);

    return res.status(201).json({
      message: "Passenger report submitted successfully.",
      report
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Could not submit report."
    });
  }
});

// Get all passenger reports
router.get("/", (req, res) => {
  res.json({
    count: reports.length,
    reports
  });
});

export default router;
