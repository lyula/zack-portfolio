import mongoose from "mongoose";

const ToolSchema = new mongoose.Schema({
  name: String,
});

export default mongoose.model("Tool", ToolSchema);
