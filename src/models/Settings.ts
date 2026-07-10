import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  companyName: string;
  logoUrl?: string;
  address?: string;
  contactEmail?: string;
  contactPhone?: string;
  gstNumber?: string;
  bankDetails?: string;
  upiId?: string;
  signatureUrl?: string;
  footerNote?: string;
  defaultTerms?: string;
}

const SettingsSchema: Schema = new Schema(
  {
    companyName: { type: String, required: true, default: 'Preet Tech (OPC) Private Limited' },
    logoUrl: { type: String },
    address: { type: String },
    contactEmail: { type: String },
    contactPhone: { type: String },
    gstNumber: { type: String },
    bankDetails: { type: String },
    upiId: { type: String },
    signatureUrl: { type: String },
    footerNote: { type: String },
    defaultTerms: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);
