import mongoose, { Schema, Document } from 'mongoose';

export interface IClient extends Document {
  clientName: string;
  companyName?: string;
  email?: string;
  phone: string;
  address?: string;
  gstNumber?: string;
  city?: string;
  state?: string;
  country?: string;
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema: Schema = new Schema(
  {
    clientName: { type: String, required: true },
    companyName: { type: String },
    email: { type: String },
    phone: { type: String, required: true },
    address: { type: String },
    gstNumber: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    notes: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Client || mongoose.model<IClient>('Client', ClientSchema);
