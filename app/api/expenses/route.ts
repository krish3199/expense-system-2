import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import Expense from '@/models/Expense';
import Client from '@/models/Client';

export async function GET() {
  await dbConnect();
  try {
    const expenses = await Expense.find({}).populate('clientId', 'clientName companyName').lean();
    // Map to include clientName directly for frontend
    const formattedExpenses = expenses.map(expense => ({
      ...expense,
      _id: expense._id.toString(),
      clientId: expense.clientId ? (expense.clientId as any)._id.toString() : undefined,
      clientName: expense.clientId ? (expense.clientId as any).clientName : undefined,
      expenseDate: expense.expenseDate.toISOString(), // Ensure date is string for frontend
      createdAt: expense.createdAt.toISOString(),
      updatedAt: expense.updatedAt.toISOString(),
    }));
    return NextResponse.json(formattedExpenses);
  } catch (error) {
    console.error('Failed to fetch expenses:', error);
    return NextResponse.json(
      { error: 'Failed to fetch expenses' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  await dbConnect();
  try {
    const data = await request.json();
    
    let clientName = undefined;
    if (data.clientId && data.clientId !== 'none') { // Check for 'none' value
      const client = await Client.findById(data.clientId);
      clientName = client?.clientName;
    }
    
    const newExpense = await Expense.create({
      ...data,
      clientId: data.clientId === 'none' ? undefined : data.clientId, // Store undefined if 'none'
      clientName,
      expenseDate: new Date(data.expenseDate), // Convert string to Date object
    });
    
    return NextResponse.json(newExpense, { status: 201 });
  } catch (error) {
    console.error('Failed to create expense:', error);
    return NextResponse.json(
      { error: 'Failed to create expense' },
      { status: 500 }
    );
  }
}
