import mongoose, { Schema, Document } from 'mongoose';

export interface IQuotationItem extends Document {
  quotationId: mongoose.Types.ObjectId;
  serviceName: string;
  description?: string;
  quantity: number;
  price: number;
  discount: number;
  tax: number;
  total: number;
  createdAt: Date;
  updatedAt: Date;
}

const QuotationItemSchema: Schema = new Schema(
  {
    quotationId: { type: Schema.Types.ObjectId, ref: 'Quotation', required: true },
    serviceName: { type: String, required: true },
    description: { type: String },
    quantity: { type: Number, required: true, default: 1 },
    price: { type: Number, required: true, default: 0 },
    discount: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.QuotationItem || mongoose.model<IQuotationItem>('QuotationItem', QuotationItemSchema);
