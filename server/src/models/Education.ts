import mongoose from "mongoose";

const EducationSchema = new mongoose.Schema({
  title: String,
  details: String,
});

export default mongoose.model("Education", EducationSchema);
