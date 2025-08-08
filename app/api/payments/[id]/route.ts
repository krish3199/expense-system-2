import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import Payment from '@/models/Payment';
import Client from '@/models/Client';
import mongoose from 'mongoose';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  try {
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid Payment ID' }, { status: 400 });
    }

    const data = await request.json();
    
    let clientName = data.clientName;
    if (data.clientId) {
      const client = await Client.findById(data.clientId);
      if (!client) {
        return NextResponse.json({ error: 'Client not found' }, { status: 404 });
      }
      clientName = client.clientName;
    }

    const updatedPayment = await Payment.findByIdAndUpdate(id, {
      ...data,
      clientName,
      paymentDate: new Date(data.paymentDate),
    }, { new: true });
    
    if (!updatedPayment) {
      return NextResponse.json(
        { error: 'Payment not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(updatedPayment);
  } catch (error) {
    console.error('Failed to update payment:', error);
    return NextResponse.json(
      { error: 'Failed to update payment' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  try {
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid Payment ID' }, { status: 400 });
    }

    const deletedPayment = await Payment.findByIdAndDelete(id);
    
    if (!deletedPayment) {
      return NextResponse.json(
        { error: 'Payment not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete payment' },
      { status: 500 }
    );
  }
}
