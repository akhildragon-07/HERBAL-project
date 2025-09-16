import mongoose from "mongoose";

const herbBatchSchema = new mongoose.Schema({
  herbName: {
    type: String,
    required: true,
  },
  scientificName: String,
  batchId: {
    type: String,
    unique: true,
    required: true,
  },
  origin: {
    geoTag: {
      latitude: Number,
      longitude: Number,
    },
    village: String,
    state: String,
    country: String,
  },
  harvestedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users", // linked to User (farmer/collector)
  },
  harvestedAt: {
    type: Date,
    default: Date.now,
  },
  qualityChecks: [
    {
      checkType: String, // e.g. "Moisture", "DNA Test"
      result: String,
      checkedBy: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
      timestamp: { type: Date, default: Date.now },
    },
  ],
  blockchainTrail: [
    {
      event: String, // e.g. "Harvested", "Processed", "Shipped"
      actor: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
      timestamp: { type: Date, default: Date.now },
      txHash: String, // future use if integrated with real blockchain
    },
  ],
});

const HerbBatch =
  mongoose.models.herbbatches || mongoose.model("herbbatches", herbBatchSchema);

export default HerbBatch;
