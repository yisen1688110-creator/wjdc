import mongoose from "mongoose";

const SurveySchema = new mongoose.Schema(
  {
    whatsapp: { type: String, required: true },
    name: { type: String, required: true },
    brokerId: { type: String, required: true },
    company: String,
    role: String,
    aum: String,
    needs: [String],
    timeline: String,
    source: String,
    note: String
  },
  { timestamps: true }
);

// 创建索引以提高查询性能
SurveySchema.index({ createdAt: -1 });
SurveySchema.index({ whatsapp: 1 });
SurveySchema.index({ name: 1 });

export const Survey = mongoose.model("Survey", SurveySchema);