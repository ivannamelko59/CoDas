import mongoose, { Schema } from 'mongoose';

export const ProjectSchema = new Schema({
  titleUk: { type: String, required: true },
  titleEn: { type: String, required: true },
  grantNumber: String,
  funder: String,
  program: String,
  startDate: Date,
  endDate: Date,
  abstractUk: String,
  abstractEn: String,
});

export const PublicationSchema = new Schema({
  title: { type: String, required: true },
  authors: [String],
  venue: String,
  year: Number,
  doi: String,
  type: String,
  indexing: String,
  fileUrl: String,
});

export const WorkPackageSchema = new Schema({
  code: { type: String, required: true },
  title: { type: String, required: true },
  leadId: { type: Schema.Types.ObjectId, ref: 'TeamMember' },
  startMonth: Number,
  endMonth: Number,
});

export const ProfileSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, required: true },
  email: { type: String, required: true },
  role: { type: String, enum: ['admin', 'lead', 'executor'], default: 'executor' },
});
