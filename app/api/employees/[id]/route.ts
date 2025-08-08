import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import Employee from '@/models/Employee';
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
      return NextResponse.json({ error: 'Invalid Employee ID' }, { status: 400 });
    }

    const data = await request.json();
    
    const assignedClientNames = [];
    if (data.assignedClients && data.assignedClients.length > 0) {
      const clients = await Client.find({ _id: { $in: data.assignedClients } });
      assignedClientNames.push(...clients.map(c => c.clientName));
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(id, {
      ...data,
      assignedClientNames,
      joinDate: new Date(data.joinDate),
    }, { new: true });
    
    if (!updatedEmployee) {
      return NextResponse.json(
        { error: 'Employee not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(updatedEmployee);
  } catch (error) {
    console.error('Failed to update employee:', error);
    return NextResponse.json(
      { error: 'Failed to update employee' },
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
      return NextResponse.json({ error: 'Invalid Employee ID' }, { status: 400 });
    }

    const deletedEmployee = await Employee.findByIdAndDelete(id);
    
    if (!deletedEmployee) {
      return NextResponse.json(
        { error: 'Employee not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete employee' },
      { status: 500 }
    );
  }
}
