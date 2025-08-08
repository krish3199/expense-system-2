import mongoose, { Schema, Document } from 'mongoose';
import { IClient } from './Client';
import { IUser } from './User';

export interface IExpense extends Document {
  expenseDate: Date;
  expenseDetails: string;
  category: string;
  amount: number;
  clientId?: mongoose.Types.ObjectId | IClient; // Reference to Client
  clientName?: string; // Denormalized client name
  receiptUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdBy?: mongoose.Types.ObjectId | IUser; // Reference to User
  createdAt: Date;
  updatedAt: Date;
}

const ExpenseSchema: Schema = new Schema({
  expenseDate: { type: Date, required: true },
  expenseDetails: { type: String, required: true },
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  clientId: { type: Schema.Types.ObjectId, ref: 'Client' },
  clientName: { type: String }, // Denormalized for easier display
  receiptUrl: { type: String },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, {
  timestamps: true,
});

export default mongoose.models.Expense || mongoose.model<IExpense>('Expense', ExpenseSchema);
