'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Download, TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts'

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d']

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('6months')
  const [loading, setLoading] = useState(true)

  // Mock analytics data
  const [analyticsData, setAnalyticsData] = useState({
    revenueGrowth: [
      { month: 'Jan', revenue: 18000, growth: 12 },
      { month: 'Feb', revenue: 20000, growth: 11 },
      { month: 'Mar', revenue: 22000, growth: 10 },
      { month: 'Apr', revenue: 19000, growth: -14 },
      { month: 'May', revenue: 23000, growth: 21 },
      { month: 'Jun', revenue: 25000, growth: 9 }
    ],
    clientAcquisition: [
      { month: 'Jan', newClients: 3, totalClients: 18 },
      { month: 'Feb', newClients: 2, totalClients: 20 },
      { month: 'Mar', newClients: 4, totalClients: 24 },
      { month: 'Apr', newClients: 1, totalClients: 25 },
      { month: 'May', newClients: 3, totalClients: 28 },
      { month: 'Jun', newClients: 2, totalClients: 30 }
    ],
    expenseBreakdown: [
      { category: 'Client Services', amount: 15000, percentage: 33 },
      { category: 'Salaries', amount: 12000, percentage: 27 },
      { category: 'Office Rent', amount: 8000, percentage: 18 },
      { category: 'Marketing', amount: 6000, percentage: 13 },
      { category: 'Utilities', amount: 4000, percentage: 9 }
    ],
    profitMargins: [
      { month: 'Jan', revenue: 18000, expenses: 7000, profit: 11000, margin: 61 },
      { month: 'Feb', revenue: 20000, expenses: 8000, profit: 12000, margin: 60 },
      { month: 'Mar', revenue: 22000, expenses: 7500, profit: 14500, margin: 66 },
      { month: 'Apr', revenue: 19000, expenses: 6500, profit: 12500, margin: 66 },
      { month: 'May', revenue: 23000, expenses: 8500, profit: 14500, margin: 63 },
      { month: 'Jun', revenue: 25000, expenses: 9000, profit: 16000, margin: 64 }
    ],
    topClients: [
      { name: 'Acme Corp', revenue: 45000, projects: 3 },
      { name: 'Tech Solutions', revenue: 35000, projects: 2 },
      { name: 'Digital Agency', revenue: 28000, projects: 4 },
      { name: 'StartupXYZ', revenue: 22000, projects: 2 },
      { name: 'Enterprise Co', revenue: 18000, projects: 1 }
    ]
  })

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 1000)
  }, [])

  const exportReport = () => {
    // Generate comprehensive report
    const reportData = {
      timeRange,
      generatedAt: new Date().toISOString(),
      summary: {
        totalRevenue: analyticsData.revenueGrowth.reduce((sum, item) => sum + item.revenue, 0),
        totalProfit: analyticsData.profitMargins.reduce((sum, item) => sum + item.profit, 0),
        averageMargin: analyticsData.profitMargins.reduce((sum, item) => sum + item.margin, 0) / analyticsData.profitMargins.length,
        totalClients: analyticsData.clientAcquisition[analyticsData.clientAcquisition.length - 1].totalClients
      },
      data: analyticsData
    }

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `analytics-report-${timeRange}.json`
    a.click()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Detailed insights and performance metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={exportReport}>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${analyticsData.revenueGrowth.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +12.5% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Profit Margin</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(analyticsData.profitMargins.reduce((sum, item) => sum + item.margin, 0) / analyticsData.profitMargins.length)}%
            </div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +2.1% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Client Growth</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analyticsData.clientAcquisition[analyticsData.clientAcquisition.length - 1].totalClients}
            </div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +15 new clients this period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue per Client</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${Math.round(analyticsData.revenueGrowth.reduce((sum, item) => sum + item.revenue, 0) / analyticsData.clientAcquisition[analyticsData.clientAcquisition.length - 1].totalClients).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 mr-1" />
              -3.2% from last period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Revenue Growth */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Revenue Growth Trend</CardTitle>
            <CardDescription>Monthly revenue and growth percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={analyticsData.revenueGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Line yAxisId="right" type="monotone" dataKey="growth" stroke="#82ca9d" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Profit Margins */}
        <Card>
          <CardHeader>
            <CardTitle>Profit Margin Analysis</CardTitle>
            <CardDescription>Revenue vs expenses and profit margins</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.profitMargins}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#8884d8" name="Revenue" />
                <Bar dataKey="expenses" fill="#82ca9d" name="Expenses" />
                <Bar dataKey="profit" fill="#ffc658" name="Profit" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>Distribution of business expenses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.expenseBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, percentage }) => `${category} ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {analyticsData.expenseBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Client Acquisition */}
        <Card>
          <CardHeader>
            <CardTitle>Client Acquisition</CardTitle>
            <CardDescription>New clients and total client growth</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData.clientAcquisition}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="newClients" stroke="#8884d8" strokeWidth={2} name="New Clients" />
                <Line type="monotone" dataKey="totalClients" stroke="#82ca9d" strokeWidth={2} name="Total Clients" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Clients */}
        <Card>
          <CardHeader>
            <CardTitle>Top Clients by Revenue</CardTitle>
            <CardDescription>Highest revenue generating clients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analyticsData.topClients.map((client, index) => (
                <div key={client.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.projects} projects</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${client.revenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">
                      {Math.round((client.revenue / analyticsData.revenueGrowth.reduce((sum, item) => sum + item.revenue, 0)) * 100)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
