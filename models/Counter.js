// models/Counter.js
const mongoose = require("mongoose");

const CounterSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true }, // e.g. "homeViews" or "app:dr-epidermis:outclicks"
    value: { type: Number, default: 0 },
  },
  { versionKey: false }
);

module.exports = mongoose.models.Counter || mongoose.model("Counter", CounterSchema);
