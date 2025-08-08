import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs'; // For password hashing (if implemented)

export async function POST(request: NextRequest) {
  await dbConnect();
  try {
    const body = await request.json();
    const { email, password } = body;

    console.log('Login attempt:', { email }); // Debug log

    // Find user by email
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log('User not found:', email);
      return NextResponse.json(
        { success: false, message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // In a real app, you would compare hashed passwords:
    // const isMatch = await bcrypt.compare(password, user.password);
    // For this demo, we'll use plain text password from the mock data
    const isMatch = user.password === password; // Using plain text for demo simplicity

    if (!isMatch) {
      console.log('Invalid password for user:', email);
      return NextResponse.json(
        { success: false, message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Create simple token (in production, use proper JWT with a secret)
    const token = `demo-token-${user._id.toString()}-${Date.now()}`;

    console.log('Login successful for:', user.email);

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login API error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
