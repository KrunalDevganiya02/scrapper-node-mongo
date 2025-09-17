import mongoose from "mongoose";

const scrapSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Scrap = mongoose.model("Scrap", scrapSchema);

export default Scrap;
