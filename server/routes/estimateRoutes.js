
import express from "express";
import reports from "../data/reportData.js";
import { routes, buses } from "../data/seedData.js";

const router = express.Router();

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function getLatestReport(busCode, route) {
  const validReports = reports.filter((report) => {
    const stopExists = route.stops.some(
      (stop) => stop.stopId === report.stopId
    );

    return (
      report.busCode === busCode &&
      report.routeCode === route.routeCode &&
      ["BUS_AT_STOP", "BUS_PASSED"].includes(report.reportType) &&
      stopExists &&
      !Number.isNaN(new Date(report.eventTime).getTime())
    );
  });

  validReports.sort(
    (a, b) => new Date(b.eventTime) - new Date(a.eventTime)
  );

  return validReports[0] || null;
}

function getConfidence(report) {
  if (!report) return "LOW";

  const ageMinutes =
    (Date.now() - new Date(report.receivedAt).getTime()) / 60000;

  if (ageMinutes < 0) return "LOW";
  if (ageMinutes <= 10) return "HIGH";
  if (ageMinutes <= 30) return "MEDIUM";

  return "LOW";
}

router.get("/:busCode", (req, res) => {
  try {
    const { busCode } = req.params;

    const bus = buses.find((item) => item.busCode === busCode);

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found."
      });
    }

    const route = routes.find(
      (item) => item.routeCode === bus.routeCode
    );

    if (!route) {
      return res.status(404).json({
        message: "Route not found for this bus."
      });
    }

    const latestReport = getLatestReport(busCode, route);

    let delayMinutes = 0;
    let upcomingStops = route.stops;

    if (latestReport) {
      const reportedStop = route.stops.find(
        (stop) => stop.stopId === latestReport.stopId
      );

      const observedTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).format(new Date(latestReport.eventTime));

      const observedMinutes = timeToMinutes(observedTime);
      const scheduledMinutes = timeToMinutes(
        reportedStop.scheduledTime
      );

      delayMinutes = observedMinutes - scheduledMinutes;

      if (delayMinutes > 720) delayMinutes -= 1440;
      if (delayMinutes < -720) delayMinutes += 1440;

      upcomingStops = route.stops.filter(
        (stop) => stop.sequence > reportedStop.sequence
      );
    }

    const confidence = getConfidence(latestReport);

    const estimates = upcomingStops.map((stop) => {
      const scheduledMinutes = timeToMinutes(stop.scheduledTime);
      const estimatedMinutes = scheduledMinutes + delayMinutes;

      return {
        stopId: stop.stopId,
        stopName: stop.name,
        sequence: stop.sequence,
        scheduledArrival: stop.scheduledTime,
        estimatedArrival: minutesToTime(estimatedMinutes),
        delayMinutes,
        confidence
      };
    });

    return res.json({
      busCode,
      routeCode: route.routeCode,
      routeName: route.name,
      latestReport: latestReport
        ? {
            stopName: latestReport.stopName,
            reportType: latestReport.reportType,
            eventTime: latestReport.eventTime
          }
        : null,
      delayMinutes,
      confidence,
      estimates
    });
  } catch (error) {
    console.error("Arrival estimation error:", error);

    return res.status(500).json({
      message: "Could not calculate arrival estimates."
    });
  }
});

export default router;

