/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import dbConnect from '@/lib/db';
import Client, { LeadStage } from '@/models/Client';
import Quotation from '@/models/Quotation';
import { revalidatePath } from 'next/cache';

export async function getClients(query?: string, filter?: string, stage?: string) {
  try {
    await dbConnect();
    
    const dbQuery: any = { isActive: true };
    
    if (stage && stage !== 'all') {
      dbQuery.stage = stage;
    }

    if (query) {
      const searchRegex = new RegExp(query, 'i');
      dbQuery.$or = [
        { clientName: searchRegex },
        { companyName: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { city: searchRegex },
      ];
    }

    let sortOption: any = { createdAt: -1 };
    if (filter === 'oldest') sortOption = { createdAt: 1 };
    if (filter === 'dealValueHigh') sortOption = { dealValue: -1 };
    if (filter === 'followUpSoon') sortOption = { nextFollowUp: 1 };
    
    const clients = await Client.find(dbQuery).sort(sortOption).lean();
    
    return {
      success: true,
      data: JSON.parse(JSON.stringify(clients)),
    };
  } catch (error: any) {
    console.error('Error fetching clients:', error);
    return { success: false, error: error.message };
  }
}

export async function getClientById(id: string) {
  try {
    await dbConnect();
    const client = await Client.findOne({ _id: id, isActive: true }).lean();
    if (!client) throw new Error('Client not found');
    
    const quotations = await Quotation.find({ clientId: id, isActive: true })
      .sort({ createdAt: -1 })
      .lean();
      
    return {
      success: true,
      data: {
        client: JSON.parse(JSON.stringify(client)),
        quotations: JSON.parse(JSON.stringify(quotations)),
      }
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function addClient(data: any) {
  try {
    await dbConnect();
    
    if (!data.clientName || !data.phone) {
      throw new Error('Client Name and Phone are required');
    }

    const newClient = await Client.create(data);
    revalidatePath('/clients');
    revalidatePath('/crm');
    
    return { success: true, data: JSON.parse(JSON.stringify(newClient)) };
  } catch (error: any) {
    console.error('Error adding client:', error);
    return { success: false, error: error.message };
  }
}

export async function updateClient(id: string, data: any) {
  try {
    await dbConnect();
    
    const updatedClient = await Client.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true }
    ).lean();
    
    if (!updatedClient) throw new Error('Client not found');
    
    revalidatePath('/clients');
    revalidatePath('/crm');
    return { success: true, data: JSON.parse(JSON.stringify(updatedClient)) };
  } catch (error: any) {
    console.error('Error updating client:', error);
    return { success: false, error: error.message };
  }
}

export async function updateClientStage(id: string, stage: LeadStage) {
  try {
    await dbConnect();
    const updatedClient = await Client.findByIdAndUpdate(
      id,
      { $set: { stage } },
      { new: true }
    ).lean();
    
    revalidatePath('/clients');
    revalidatePath('/crm');
    return { success: true, data: JSON.parse(JSON.stringify(updatedClient)) };
  } catch (error: any) {
    console.error('Error updating client stage:', error);
    return { success: false, error: error.message };
  }
}

export async function addClientActivity(id: string, activity: { type: string; title: string; notes?: string; date?: string; performedBy?: string }) {
  try {
    await dbConnect();
    const updatedClient = await Client.findByIdAndUpdate(
      id,
      { 
        $push: { 
          activities: {
            ...activity,
            date: activity.date ? new Date(activity.date) : new Date(),
          } 
        } 
      },
      { new: true }
    ).lean();
    
    revalidatePath('/clients');
    revalidatePath('/crm');
    return { success: true, data: JSON.parse(JSON.stringify(updatedClient)) };
  } catch (error: any) {
    console.error('Error logging client activity:', error);
    return { success: false, error: error.message };
  }
}

export async function deleteClient(id: string) {
  try {
    await dbConnect();
    
    // Soft delete
    await Client.findByIdAndUpdate(id, { isActive: false });
    
    revalidatePath('/clients');
    revalidatePath('/crm');
    return { success: true };
  } catch (error: any) {
    console.error('Error deleting client:', error);
    return { success: false, error: error.message };
  }
}
