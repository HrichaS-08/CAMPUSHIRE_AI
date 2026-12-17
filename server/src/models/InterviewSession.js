import mongoose from 'mongoose';

const turnSchema = new mongoose.Schema(
  {
    speaker: {
      type: String,
      enum: ['interviewer', 'candidate'],
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    at: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const interviewSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    jobRoleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'JobRole',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed'],
      default: 'pending',
    },
    turns: {
      type: [turnSchema],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model('InterviewSession', interviewSessionSchema);
