import mongoose from "mongoose";

const traceLedgerSchema = new mongoose.Schema({
  batchId: {
    type: String,
    required: true,
  },
  events: [
    {
      action: String,
      details: Object,
      actor: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
      timestamp: { type: Date, default: Date.now },
      hash: String, // hash of event for immutability
      prevHash: String, // links to previous event
    },
  ],
});

const TraceLedger =
  mongoose.models.traceledgers || mongoose.model("traceledgers", traceLedgerSchema);

export default TraceLedger;
