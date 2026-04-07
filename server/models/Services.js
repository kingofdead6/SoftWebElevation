import mongoose from 'mongoose';

const servicesSchema = new mongoose.Schema({
  emoji: { type: String, required: true },
  title: { type: String, required: true },
  idealFor: { type: String, required: true },
  properties: { type: [String], required: true },
  price: { type: String, required: true },
  showOnMainPage: { type: Boolean, default: false },
});

export default mongoose.models.Services || mongoose.model('Services', servicesSchema);