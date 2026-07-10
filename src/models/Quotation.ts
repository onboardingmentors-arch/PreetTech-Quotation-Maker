import mongoose, { Schema, Document } from 'mongoose';

export interface IQuotation extends Document {
  quotationNumber: string;
  clientId: mongoose.Types.ObjectId;
  quotationDate: Date;
  validUntil: Date;
  status: 'Draft' | 'Sent' | 'Approved' | 'Rejected';
  salesPerson?: string;
  currency: string;
  subtotal: number;
  discount: number;
  gst: number;
  grandTotal: number;
  terms?: string;
  notes?: string;
  pdfUrl?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const QuotationSchema: Schema = new Schema(
  {
    quotationNumber: { type: String, required: true, unique: true },
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true },
    quotationDate: { type: Date, required: true },
    validUntil: { type: Date },
    status: {
      type: String,
      enum: ['Draft', 'Sent', 'Approved', 'Rejected'],
      default: 'Draft',
    },
    salesPerson: { type: String },
    currency: { type: String, default: 'INR' },
    subtotal: { type: Number, required: true, default: 0 },
    discount: { type: Number, required: true, default: 0 },
    gst: { type: Number, required: true, default: 0 },
    grandTotal: { type: Number, required: true, default: 0 },
    terms: { type: String },
    notes: { type: String },
    pdfUrl: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Quotation || mongoose.model<IQuotation>('Quotation', QuotationSchema);
