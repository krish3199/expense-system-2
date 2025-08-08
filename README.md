# Advanced Expense Management System

A comprehensive expense management system built with Next.js, TypeScript, and modern web technologies. This system provides complete business management capabilities including client management, expense tracking, payment processing, employee management, and detailed analytics.

## 🚀 Features

### Core Modules
- **Dashboard**: Real-time overview with charts and key metrics
- **Client Management**: Complete client database with service tracking
- **Expense Management**: Categorized expense tracking with client linking
- **Payment Management**: Payment tracking with automatic calculations
- **Employee Management**: Team management with client assignments
- **Analytics**: Detailed business insights and reporting

### Key Capabilities
- **Authentication**: Role-based access (Admin/Employee)
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Search & Filter**: Advanced filtering across all modules
- **Data Export**: CSV export functionality
- **Persistent Data**: Data stored in MongoDB, persists across refreshes and server restarts.
- **Interactive Charts**: Visual data representation using Recharts

## 🛠️ Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Modern UI component library
- **Recharts**: Interactive charts and graphs
- **Lucide React**: Beautiful icons

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **JWT Authentication**: Secure token-based auth
- **RESTful APIs**: Standard HTTP methods

### Database
- **MongoDB**: NoSQL database for flexible data storage
- **Mongoose**: ODM for Node.js to interact with MongoDB
- **Relationships**: Proper data relationships defined in Mongoose schemas
- **Indexing**: Optimized for performance

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm/yarn/pnpm
- A running MongoDB instance (local or cloud like MongoDB Atlas)

### Quick Start
1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd expense-management-system
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Environment Setup**
   Create a `.env.local` file in the root of your project and add your MongoDB URI:
   \`\`\`env
   MONGODB_URI=mongodb://localhost:27017/expense-management # Replace with your MongoDB connection string
   JWT_SECRET=your-secret-key-here # Keep this secret and strong
   \`\`\`
   *For MongoDB Atlas, your URI will look something like: `mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/<database-name>?retryWrites=true&w=majority`*

4. **Seed the database (Optional, but recommended for initial data)**
   This script will clear existing data and insert sample data.
   \`\`\`bash
   node scripts/seed.js
   \`\`\`

5. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

6. **Access the application**
   Open [http://localhost:3000](http://localhost:3000)

### Demo Credentials
- **Admin**: admin@demo.com / admin123
- **Employee**: employee@demo.com / emp123

## 📊 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Token verification

### Client Management
- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create new client
- `PUT /api/clients/[id]` - Update client
- `DELETE /api/clients/[id]` - Delete client

### Expense Management
- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/[id]` - Update expense
- `DELETE /api/expenses/[id]` - Delete expense

### Payment Management
- `GET /api/payments` - Get all payments
- `POST /api/payments` - Create new payment
- `PUT /api/payments/[id]` - Update payment
- `DELETE /api/payments/[id]` - Delete payment

### Employee Management
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create new employee
- `PUT /api/employees/[id]` - Update employee
- `DELETE /api/employees/[id]` - Delete employee

### Analytics
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🎨 UI Components

### Layout Components
- **Sidebar Navigation**: Collapsible sidebar with role-based menu items
- **Header**: User info and logout functionality
- **Responsive Design**: Mobile-first approach

### Data Components
- **Data Tables**: Sortable, filterable tables with pagination
- **Charts**: Interactive charts using Recharts
- **Forms**: Comprehensive forms with validation
- **Modals**: Dialog-based CRUD operations

### Utility Components
- **Search**: Real-time search functionality
- **Filters**: Advanced filtering options
- **Export**: CSV export capabilities
- **Loading States**: Skeleton loaders and spinners

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Access**: Admin and Employee role separation
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Cross-origin request protection

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Enhanced tablet experience
- **Desktop**: Full-featured desktop interface
- **Touch Friendly**: Touch-optimized interactions

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables (`MONGODB_URI`, `JWT_SECRET`) in Vercel dashboard
4. Deploy automatically

### Other Platforms
- **Netlify**: Static site deployment
- **Railway**: Full-stack deployment
- **DigitalOcean**: VPS deployment

## 🧪 Testing

### Sample Data
The system includes comprehensive sample data (seeded via `scripts/seed.js`):
- 2 demo users (admin, employee)
- 5 sample clients with different statuses
- 7 sample expenses across various categories
- 5 sample payments with different statuses
- 6 sample employees with various skills
- Realistic financial data for analytics

### Test Scenarios
1. **Authentication Flow**: Login with different roles
2. **CRUD Operations**: Create, read, update, delete across all modules
3. **Search & Filter**: Test filtering and search functionality
4. **Export Features**: Test CSV export functionality
5. **Responsive Design**: Test across different screen sizes

## 📈 Analytics & Reporting

### Dashboard Metrics
- Total Income, Expenses, and Profit
- Client and Employee counts
- Pending payments tracking
- Recent activities feed

### Advanced Analytics
- Revenue growth trends
- Profit margin analysis
- Expense category breakdown
- Client acquisition metrics
- Top performing clients

### Export Capabilities
- CSV export for all data modules
- Comprehensive analytics reports
- Custom date range filtering

## 🔧 Customization

### Theming
- Built with Tailwind CSS for easy customization
- Dark/Light mode support
- Custom color schemes
- Responsive breakpoints

### Adding New Features
1. Create new API routes in `app/api/`
2. Add new pages in `app/dashboard/`
3. Create reusable components in `components/`
4. Update navigation in `components/app-sidebar.tsx`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the sample data and API endpoints

## 🔄 Future Enhancements

- **Real-time Notifications**: WebSocket integration
- **File Upload**: Receipt and document management
- **Advanced Reporting**: PDF report generation
- **Multi-tenant Support**: Multiple organization support
- **Mobile App**: React Native mobile application
- **Integration APIs**: Third-party service integrations
