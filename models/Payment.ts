import mongoose, { Schema, Document } from 'mongoose';
import { IClient } from './Client';

export interface IPayment extends Document {
  clientId: mongoose.Types.ObjectId | IClient; // Reference to Client
  clientName: string; // Denormalized client name
  serviceCost: number;
  paidAmount: number;
  pendingAmount: number;
  paymentDate: Date;
  paymentMethod: string;
  status: 'completed' | 'partial' | 'pending' | 'overdue';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema: Schema = new Schema({
  clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true },
  clientName: { type: String, required: true }, // Denormalized for easier display
  serviceCost: { type: Number, required: true },
  paidAmount: { type: Number, required: true },
  pendingAmount: { type: Number, required: true },
  paymentDate: { type: Date, required: true },
  paymentMethod: { type: String, required: true },
  status: { type: String, enum: ['completed', 'partial', 'pending', 'overdue'], default: 'pending' },
  notes: { type: String },
}, {
  timestamps: true,
});

export default mongoose.models.Payment || mongoose.model<IPayment>('Payment', PaymentSchema);
