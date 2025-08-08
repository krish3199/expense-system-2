import mongoose, { Schema, Document } from 'mongoose';
import { IClient } from './Client';

export interface IEmployee extends Document {
  employeeName: string;
  email: string;
  phone: string;
  skills: string[];
  workExpertise: string;
  assignedClients: mongoose.Types.ObjectId[] | IClient[]; // References to Clients
  assignedClientNames: string[]; // Denormalized client names
  status: 'active' | 'inactive' | 'on-leave';
  salary: number;
  joinDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeSchema: Schema = new Schema({
  employeeName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  skills: { type: [String], default: [] },
  workExpertise: { type: String, required: true },
  assignedClients: [{ type: Schema.Types.ObjectId, ref: 'Client' }],
  assignedClientNames: { type: [String], default: [] }, // Denormalized for easier display
  status: { type: String, enum: ['active', 'inactive', 'on-leave'], default: 'active' },
  salary: { type: Number, required: true },
  joinDate: { type: Date, required: true },
}, {
  timestamps: true,
});

export default mongoose.models.Employee || mongoose.model<IEmployee>('Employee', EmployeeSchema);
