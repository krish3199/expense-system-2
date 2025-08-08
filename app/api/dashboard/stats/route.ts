import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import Client from '@/models/Client';
import Expense from '@/models/Expense';
import Payment from '@/models/Payment';
import Employee from '@/models/Employee';

export async function GET() {
  await dbConnect();
  try {
    const totalClients = await Client.countDocuments();
    const totalEmployees = await Employee.countDocuments();

    const totalIncomeResult = await Payment.aggregate([
      { $group: { _id: null, total: { $sum: '$paidAmount' } } }
    ]);
    const totalIncome = totalIncomeResult.length > 0 ? totalIncomeResult[0].total : 0;

    const totalExpensesResult = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalExpenses = totalExpensesResult.length > 0 ? totalExpensesResult[0].total : 0;

    const profit = totalIncome - totalExpenses;

    const pendingPaymentsResult = await Payment.aggregate([
      { $match: { status: { $in: ['pending', 'partial', 'overdue'] } } },
      { $group: { _id: null, total: { $sum: '$pendingAmount' } } }
    ]);
    const pendingPayments = pendingPaymentsResult.length > 0 ? pendingPaymentsResult[0].total : 0;

    // Recent Activities (last 4 activities, could be more complex)
    const recentActivities = await Promise.all([
      Client.find().sort({ createdAt: -1 }).limit(1).lean().then(c => c.map(item => ({ id: item._id.toString(), type: 'client', description: `New client onboarded: ${item.companyName}`, date: item.createdAt.toISOString() }))),
      Expense.find().sort({ createdAt: -1 }).limit(1).lean().then(e => e.map(item => ({ id: item._id.toString(), type: 'expense', description: item.expenseDetails, amount: item.amount, date: item.createdAt.toISOString() }))),
      Payment.find().sort({ createdAt: -1 }).limit(1).lean().then(p => p.map(item => ({ id: p._id.toString(), type: 'income', description: `Payment received from ${item.clientName}`, amount: item.paidAmount, date: item.createdAt.toISOString() }))),
      Employee.find().sort({ createdAt: -1 }).limit(1).lean().then(e => e.map(item => ({ id: e._id.toString(), type: 'employee', description: `New employee: ${item.employeeName}`, date: item.createdAt.toISOString() })))
    ]).then(results => results.flat().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 4));


    // Monthly Data (last 6 months)
    const now = new Date();
    const monthlyData = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
      const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);

      const monthName = date.toLocaleString('default', { month: 'short' });

      const monthIncomeResult = await Payment.aggregate([
        { $match: { paymentDate: { $gte: startOfMonth, $lte: endOfMonth } } },
        { $group: { _id: null, total: { $sum: '$paidAmount' } } }
      ]);
      const monthIncome = monthIncomeResult.length > 0 ? monthIncomeResult[0].total : 0;

      const monthExpensesResult = await Expense.aggregate([
        { $match: { expenseDate: { $gte: startOfMonth, $lte: endOfMonth } } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]);
      const monthExpenses = monthExpensesResult.length > 0 ? monthExpensesResult[0].total : 0;

      monthlyData.push({
        month: monthName,
        income: monthIncome,
        expenses: monthExpenses,
        profit: monthIncome - monthExpenses
      });
    }

    // Expense Categories
    const expenseCategories = await Expense.aggregate([
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
      { $project: { name: '$_id', value: '$total', _id: 0 } },
      { $sort: { value: -1 } },
      { $limit: 5 }
    ]);

    // Assign colors to categories (simple approach)
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];
    const coloredExpenseCategories = expenseCategories.map((cat, index) => ({
      ...cat,
      color: COLORS[index % COLORS.length]
    }));

    const stats = {
      totalIncome,
      totalExpenses,
      profit,
      totalClients,
      totalEmployees,
      pendingPayments,
      recentActivities,
      monthlyData,
      expenseCategories: coloredExpenseCategories
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Failed to fetch dashboard stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    );
  }
}
