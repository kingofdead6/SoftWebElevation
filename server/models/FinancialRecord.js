import mongoose from 'mongoose';

const financialRecordSchema = new mongoose.Schema({
  amount: { type: Number, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
}, { timestamps: true });

export default mongoose.model('FinancialRecord', financialRecordSchema);