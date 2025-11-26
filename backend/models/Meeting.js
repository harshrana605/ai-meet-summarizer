import mongoose from 'mongoose';

const meetingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, default: 'Processing Meeting...' },
    status: { 
      type: String, 
      enum: ['processing', 'completed', 'failed'], 
      default: 'processing' 
    },
    transcript: { type: String }, // Optional until complete
    summary: { type: String },    // Optional until complete
    decisions: [{ type: String }],
    tasks: [{
      task: String,
      owner: String,
      dueDate: String
    }]
  },
  { timestamps: true }
);

const Meeting = mongoose.model('Meeting', meetingSchema);
export default Meeting;