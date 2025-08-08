import mongoose from 'mongoose';
import User from '../models/User.js';
import Client from '../models/Client.js';
import Expense from '../models/Expense.js';
import Payment from '../models/Payment.js';
import Employee from '../models/Employee.js';
import 'dotenv/config'; // Load environment variables from .env file

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please define the MONGODB_URI environment variable in a .env file');
  process.exit(1);
}

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Client.deleteMany({});
    await Expense.deleteMany({});
    await Payment.deleteMany({});
    await Employee.deleteMany({});
    console.log('Existing data cleared');

    // Insert demo users
    const users = await User.insertMany([
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'), name: 'Admin User', email: 'admin@demo.com', password: 'admin123', role: 'admin' },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439012'), name: 'Employee User', email: 'employee@demo.com', password: 'emp123', role: 'employee' },
    ]);
    console.log('Users seeded');

    // Insert sample clients
    const clients = await Client.insertMany([
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439021'), clientName: 'John Smith', companyName: 'Acme Corporation', email: 'john@acme.com', phone: '+1-555-0123', address: '123 Business St, New York, NY 10001', serviceName: 'Web Development', additionalServices: ['SEO Optimization', 'Maintenance'], status: 'active', totalPaid: 15000.00, totalPending: 5000.00 },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439022'), clientName: 'Sarah Johnson', companyName: 'Tech Solutions Inc', email: 'sarah@techsol.com', phone: '+1-555-0124', address: '456 Tech Ave, San Francisco, CA 94105', serviceName: 'Mobile App Development', additionalServices: ['UI/UX Design', 'App Store Optimization'], status: 'active', totalPaid: 25000.00, totalPending: 10000.00 },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439023'), clientName: 'Michael Brown', companyName: 'Digital Marketing Pro', email: 'michael@digipro.com', phone: '+1-555-0125', address: '789 Marketing Blvd, Chicago, IL 60601', serviceName: 'Digital Marketing', additionalServices: ['Social Media Management', 'Content Creation'], status: 'active', totalPaid: 8000.00, totalPending: 2000.00 },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439024'), clientName: 'Emily Davis', companyName: 'StartupXYZ', email: 'emily@startupxyz.com', phone: '+1-555-0126', address: '321 Innovation Dr, Austin, TX 73301', serviceName: 'Full Stack Development', additionalServices: ['Database Design', 'API Development'], status: 'pending', totalPaid: 0.00, totalPending: 15000.00 },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439025'), clientName: 'Robert Wilson', companyName: 'Enterprise Solutions', email: 'robert@enterprise.com', phone: '+1-555-0127', address: '654 Corporate Way, Boston, MA 02101', serviceName: 'Enterprise Software', additionalServices: ['Training', 'Support'], status: 'active', totalPaid: 45000.00, totalPending: 0.00 },
    ]);
    console.log('Clients seeded');

    // Insert sample expenses
    await Expense.insertMany([
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439031'), expenseDate: new Date('2024-01-15'), expenseDetails: 'Office rent for January 2024', category: 'Office Supplies', amount: 2000.00, clientId: null, status: 'approved', createdBy: users[0]._id },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439032'), expenseDate: new Date('2024-01-10'), expenseDetails: 'Software licenses renewal (Adobe Creative Suite)', category: 'Software', amount: 500.00, clientId: null, status: 'approved', createdBy: users[0]._id },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439033'), expenseDate: new Date('2024-01-20'), expenseDetails: 'Client meeting travel expenses', category: 'Travel', amount: 350.00, clientId: clients[0]._id, clientName: clients[0].clientName, status: 'approved', createdBy: users[1]._id },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439034'), expenseDate: new Date('2024-01-25'), expenseDetails: 'Marketing campaign for client project', category: 'Marketing', amount: 1200.00, clientId: clients[1]._id, clientName: clients[1].clientName, status: 'pending', createdBy: users[1]._id },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439035'), expenseDate: new Date('2024-02-01'), expenseDetails: 'New development equipment', category: 'Equipment', amount: 800.00, clientId: null, status: 'approved', createdBy: users[0]._id },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439036'), expenseDate: new Date('2024-02-05'), expenseDetails: 'Client service maintenance', category: 'Client Service', amount: 450.00, clientId: clients[2]._id, clientName: clients[2].clientName, status: 'approved', createdBy: users[1]._id },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439037'), expenseDate: new Date('2024-02-10'), expenseDetails: 'Utility bills for February', category: 'Utilities', amount: 300.00, clientId: null, status: 'approved', createdBy: users[0]._id },
    ]);
    console.log('Expenses seeded');

    // Insert sample payments
    await Payment.insertMany([
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439041'), clientId: clients[0]._id, clientName: clients[0].clientName, serviceCost: 20000.00, paidAmount: 15000.00, pendingAmount: 5000.00, paymentDate: new Date('2024-01-15'), paymentMethod: 'Bank Transfer', status: 'partial', notes: 'First installment received, remaining due in 30 days' },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439042'), clientId: clients[1]._id, clientName: clients[1].clientName, serviceCost: 35000.00, paidAmount: 25000.00, pendingAmount: 10000.00, paymentDate: new Date('2024-01-20'), paymentMethod: 'Credit Card', status: 'partial', notes: 'Partial payment, final payment scheduled for next month' },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439043'), clientId: clients[2]._id, clientName: clients[2].clientName, serviceCost: 10000.00, paidAmount: 8000.00, pendingAmount: 2000.00, paymentDate: new Date('2024-01-25'), paymentMethod: 'Check', status: 'partial', notes: 'Most of the payment received' },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439044'), clientId: clients[4]._id, clientName: clients[4].clientName, serviceCost: 45000.00, paidAmount: 45000.00, pendingAmount: 0.00, paymentDate: new Date('2024-02-01'), paymentMethod: 'Bank Transfer', status: 'completed', notes: 'Full payment received for enterprise project' },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439045'), clientId: clients[3]._id, clientName: clients[3].clientName, serviceCost: 15000.00, paidAmount: 0.00, pendingAmount: 15000.00, paymentDate: new Date('2024-02-15'), paymentMethod: 'Pending', status: 'pending', notes: 'Project started, payment pending' },
    ]);
    console.log('Payments seeded');

    // Insert sample employees
    await Employee.insertMany([
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439051'), employeeName: 'Alice Johnson', email: 'alice@company.com', phone: '+1-555-0201', skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'], workExpertise: 'Full Stack Development', assignedClients: [clients[0]._id, clients[3]._id], assignedClientNames: [clients[0].clientName, clients[3].clientName], status: 'active', salary: 75000.00, joinDate: new Date('2023-01-15') },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439052'), employeeName: 'Bob Wilson', email: 'bob@company.com', phone: '+1-555-0202', skills: ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'Prototyping'], workExpertise: 'UI/UX Design', assignedClients: [clients[1]._id], assignedClientNames: [clients[1].clientName], status: 'active', salary: 65000.00, joinDate: new Date('2023-03-01') },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439053'), employeeName: 'Carol Martinez', email: 'carol@company.com', phone: '+1-555-0203', skills: ['Digital Marketing', 'SEO', 'Google Ads', 'Analytics'], workExpertise: 'Digital Marketing', assignedClients: [clients[2]._id], assignedClientNames: [clients[2].clientName], status: 'active', salary: 55000.00, joinDate: new Date('2023-05-15') },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439054'), employeeName: 'David Lee', email: 'david@company.com', phone: '+1-555-0204', skills: ['Python', 'Django', 'PostgreSQL', 'AWS'], workExpertise: 'Backend Development', assignedClients: [clients[4]._id], assignedClientNames: [clients[4].clientName], status: 'active', salary: 80000.00, joinDate: new Date('2023-02-01') },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439055'), employeeName: 'Eva Chen', email: 'eva@company.com', phone: '+1-555-0205', skills: ['Project Management', 'Agile', 'Scrum', 'Team Leadership'], workExpertise: 'Project Management', assignedClients: [clients[0]._id, clients[1]._id, clients[4]._id], assignedClientNames: [clients[0].clientName, clients[1].clientName, clients[4].clientName], status: 'active', salary: 70000.00, joinDate: new Date('2023-04-01') },
      { _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439056'), employeeName: 'Frank Rodriguez', email: 'frank@company.com', phone: '+1-555-0206', skills: ['DevOps', 'Docker', 'Kubernetes', 'CI/CD'], workExpertise: 'DevOps Engineering', assignedClients: [], assignedClientNames: [], status: 'on-leave', salary: 85000.00, joinDate: new Date('2023-06-01') },
    ]);
    console.log('Employees seeded');

    console.log('Database seeding complete!');
  } catch (error) {
    console.error('Database seeding failed:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
  }
};

seedData();
