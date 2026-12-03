import mongoose from "mongoose";

const busSchema = new mongoose.Schema({
  busCode: {
    type: String,
    required: true,
    unique: true
  },
  registrationNumber: {
    type: String,
    required: true
  },
  routeCode: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Bus = mongoose.model("Bus", busSchema);

export default Bus;