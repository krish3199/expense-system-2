import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import Payment from '@/models/Payment';
import Client from '@/models/Client';

export async function GET() {
  await dbConnect();
  try {
    const payments = await Payment.find({}).populate('clientId', 'clientName companyName').lean();
    const formattedPayments = payments.map(payment => ({
      ...payment,
      _id: payment._id.toString(),
      clientId: (payment.clientId as any)._id.toString(),
      clientName: (payment.clientId as any).clientName,
      paymentDate: payment.paymentDate.toISOString(),
      createdAt: payment.createdAt.toISOString(),
      updatedAt: payment.updatedAt.toISOString(),
    }));
    return NextResponse.json(formattedPayments);
  } catch (error) {
    console.error('Failed to fetch payments:', error);
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  await dbConnect();
  try {
    const data = await request.json();
    
    const client = await Client.findById(data.clientId);
    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }
    
    const newPayment = await Payment.create({
      ...data,
      clientName: client.clientName,
      paymentDate: new Date(data.paymentDate),
    });
    
    return NextResponse.json(newPayment, { status: 201 });
  } catch (error) {
    console.error('Failed to create payment:', error);
    return NextResponse.json(
      { error: 'Failed to create payment' },
      { status: 500 }
    );
  }
}
