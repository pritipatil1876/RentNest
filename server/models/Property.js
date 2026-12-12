
import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    location: {
      type: String,
      required: true,
      trim: true
    },
    rent: {
      type: Number,
      required: true,
      min: 0
    },
    description: {
      type: String,
      default: ''
    },
    bedrooms: {
      type: Number,
      default: 1
    },
    propertyType: {
      type: String,
      default: 'Apartment'
    }
  },
  {
    timestamps: true
  }
);

const Property = mongoose.model('Property', propertySchema);

export default Property;
