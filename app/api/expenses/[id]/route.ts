import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import Expense from '@/models/Expense';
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
      return NextResponse.json({ error: 'Invalid Expense ID' }, { status: 400 });
    }

    const data = await request.json();
    
    let clientName = data.clientName; // Keep existing clientName by default
    if (data.clientId && data.clientId !== 'none') {
      const client = await Client.findById(data.clientId);
      clientName = client?.clientName;
    } else if (data.clientId === 'none') {
      clientName = undefined; // Clear clientName if 'none' is selected
    }

    const updatedExpense = await Expense.findByIdAndUpdate(id, {
      ...data,
      clientId: data.clientId === 'none' ? undefined : data.clientId,
      clientName,
      expenseDate: new Date(data.expenseDate),
    }, { new: true });
    
    if (!updatedExpense) {
      return NextResponse.json(
        { error: 'Expense not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(updatedExpense);
  } catch (error) {
    console.error('Failed to update expense:', error);
    return NextResponse.json(
      { error: 'Failed to update expense' },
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
      return NextResponse.json({ error: 'Invalid Expense ID' }, { status: 400 });
    }

    const deletedExpense = await Expense.findByIdAndDelete(id);
    
    if (!deletedExpense) {
      return NextResponse.json(
        { error: 'Expense not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete expense' },
      { status: 500 }
    );
  }
}
