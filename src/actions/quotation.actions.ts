/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import dbConnect from '@/lib/db';
import Quotation from '@/models/Quotation';
import QuotationItem from '@/models/QuotationItem';
import { revalidatePath } from 'next/cache';

export async function getQuotations(query?: string, filter?: string) {
  try {
    await dbConnect();
    
    // We will populate clientId to get client details
    const dbQuery: any = { isActive: true };
    
    if (filter && filter !== 'all') {
      dbQuery.status = { $regex: new RegExp(`^${filter}$`, 'i') };
    }
    
    if (query) {
      const searchRegex = new RegExp(query, 'i');
      dbQuery.$or = [
        { quotationNumber: searchRegex },
        { clientName: searchRegex }, // stored denormalized for easy search
      ];
    }

    const sortOption: any = { createdAt: -1 };
    
    const quotations = await Quotation.find(dbQuery)
      .populate('clientId', 'clientName companyName email phone')
      .sort(sortOption)
      .lean();
      
    return {
      success: true,
      data: JSON.parse(JSON.stringify(quotations)),
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function createQuotation(quoteData: any, itemsData: any[]) {
  try {
    await dbConnect();
    
    // Use session/transaction for atomicity
    const session = await Quotation.startSession();
    session.startTransaction();
    
    try {
      const newQuote = await Quotation.create([quoteData], { session });
      
      const itemsWithQuoteId = itemsData.map(item => ({
        ...item,
        quotationId: newQuote[0]._id
      }));
      
      await QuotationItem.insertMany(itemsWithQuoteId, { session });
      
      await session.commitTransaction();
      session.endSession();
      
      revalidatePath('/quotations');
      return { success: true, data: JSON.parse(JSON.stringify(newQuote[0])) };
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
    
  } catch (error: any) {
    console.error('Error creating quotation:', error);
    return { success: false, error: error.message };
  }
}

export async function deleteQuotation(id: string) {
  try {
    await dbConnect();
    await Quotation.findByIdAndUpdate(id, { isActive: false });
    revalidatePath('/quotations');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateQuotationStatus(id: string, status: string) {
  try {
    await dbConnect();
    await Quotation.findByIdAndUpdate(id, { status });
    revalidatePath('/quotations');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
