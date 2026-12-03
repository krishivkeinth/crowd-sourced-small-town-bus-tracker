
import mongoose from "mongoose";

const stopSchema = new mongoose.Schema(
  {
    stopId: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    sequence: {
      type: Number,
      required: true
    },
    scheduledTime: {
      type: String,
      required: true
    }
  },
  { _id: false }
);

const routeSchema = new mongoose.Schema(
  {
    routeCode: {
      type: String,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true
    },
    assignedBus: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bus",
      required: true
    },
    stops: {
      type: [stopSchema],
      validate: {
        validator: (stops) =>
          stops.length >= 2 &&
          stops.every((stop, index) =>
            index === 0 || stop.sequence > stops[index - 1].sequence
          ),
        message: "Stops must be in increasing sequence order."
      }
    }
  },
  { timestamps: true }
);

const Route = mongoose.model("Route", routeSchema);

export default Route;
