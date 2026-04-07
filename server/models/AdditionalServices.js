import mongoose from 'mongoose';

const additionalServicesSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: String, required: true },
  showOnMainPage: { type: Boolean, default: false },
});

export default mongoose.models.AdditionalServices || mongoose.model('AdditionalServices', additionalServicesSchema);