import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import Employee from '@/models/Employee';
import Client from '@/models/Client';

export async function GET() {
  await dbConnect();
  try {
    const employees = await Employee.find({}).populate('assignedClients', 'clientName companyName').lean();
    const formattedEmployees = employees.map(employee => ({
      ...employee,
      _id: employee._id.toString(),
      assignedClients: employee.assignedClients.map((client: any) => client._id.toString()),
      assignedClientNames: employee.assignedClients.map((client: any) => client.clientName),
      joinDate: employee.joinDate.toISOString(),
      createdAt: employee.createdAt.toISOString(),
      updatedAt: employee.updatedAt.toISOString(),
    }));
    return NextResponse.json(formattedEmployees);
  } catch (error) {
    console.error('Failed to fetch employees:', error);
    return NextResponse.json(
      { error: 'Failed to fetch employees' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  await dbConnect();
  try {
    const data = await request.json();
    
    const assignedClientNames = [];
    if (data.assignedClients && data.assignedClients.length > 0) {
      const clients = await Client.find({ _id: { $in: data.assignedClients } });
      assignedClientNames.push(...clients.map(c => c.clientName));
    }
    
    const newEmployee = await Employee.create({
      ...data,
      assignedClientNames,
      joinDate: new Date(data.joinDate),
    });
    
    return NextResponse.json(newEmployee, { status: 201 });
  } catch (error) {
    console.error('Failed to create employee:', error);
    return NextResponse.json(
      { error: 'Failed to create employee' },
      { status: 500 }
    );
  }
}
