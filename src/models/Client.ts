import mongoose, { Schema, Document } from 'mongoose';

export type LeadStage = 'lead' | 'contacted' | 'quotation_sent' | 'negotiation' | 'won' | 'lost';

export interface IActivity {
  _id?: string;
  type: 'call' | 'email' | 'meeting' | 'note' | 'task';
  title: string;
  notes?: string;
  date: Date;
  performedBy?: string;
}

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
  // CRM Attributes
  stage: LeadStage;
  dealValue?: number;
  expectedCloseDate?: Date;
  assignedTo?: string;
  leadSource?: string;
  nextFollowUp?: Date;
  activities: IActivity[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ActivitySchema: Schema = new Schema(
  {
    type: { 
      type: String, 
      enum: ['call', 'email', 'meeting', 'note', 'task'],
      default: 'note' 
    },
    title: { type: String, required: true },
    notes: { type: String },
    date: { type: Date, default: Date.now },
    performedBy: { type: String, default: 'Preet Tech Team' },
  },
  { timestamps: true }
);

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
    // CRM Fields
    stage: {
      type: String,
      enum: ['lead', 'contacted', 'quotation_sent', 'negotiation', 'won', 'lost'],
      default: 'lead',
    },
    dealValue: { type: Number, default: 0 },
    expectedCloseDate: { type: Date },
    assignedTo: { type: String, default: 'Sales Team' },
    leadSource: { type: String, default: 'Website / Referral' },
    nextFollowUp: { type: Date },
    activities: [ActivitySchema],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Client || mongoose.model<IClient>('Client', ClientSchema);
