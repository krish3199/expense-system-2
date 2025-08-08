import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import Client from '@/models/Client';

export async function GET() {
  await dbConnect();
  try {
    const clients = await Client.find({});
    return NextResponse.json(clients);
  } catch (error) {
    console.error('Failed to fetch clients:', error);
    return NextResponse.json(
      { error: 'Failed to fetch clients' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  await dbConnect();
  try {
    const data = await request.json();
    
    const newClient = await Client.create({
      ...data,
      totalPaid: 0,
      totalPending: 0,
    });
    
    return NextResponse.json(newClient, { status: 201 });
  } catch (error) {
    console.error('Failed to create client:', error);
    return NextResponse.json(
      { error: 'Failed to create client' },
      { status: 500 }
    );
  }
}
