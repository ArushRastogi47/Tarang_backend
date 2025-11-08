import mongoose from 'mongoose';

/**
 * Disaster Report Schema
 * Stores user-submitted disaster reports with location, images, and details
 */
const reportSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: [true, 'User ID is required'],
    index: true
  },
  location: {
    type: String,
    required: [true, 'Location is required']
  },
  coordinates: {
    lat: {
      type: Number,
      required: [true, 'Latitude is required']
    },
    lng: {
      type: Number,
      required: [true, 'Longitude is required']
    }
  },
  problemType: {
    type: String,
    required: [true, 'Problem type is required'],
    enum: ['Flood', 'Earthquake', 'Fire', 'Landslide', 'Cyclone', 'Drought', 'Other'],
    index: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  imageUrl: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'resolved'],
    default: 'pending',
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update updatedAt before saving
reportSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Create indexes for better query performance
reportSchema.index({ createdAt: -1 });
reportSchema.index({ userId: 1, createdAt: -1 });
reportSchema.index({ problemType: 1, status: 1 });

export default mongoose.model('Report', reportSchema);

