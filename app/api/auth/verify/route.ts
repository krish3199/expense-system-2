import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import mongoose from 'mongoose';

export async function GET(request: NextRequest) {
  await dbConnect();
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, message: 'No token provided' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    
    // Simple token validation (extract user ID)
    if (token.startsWith('demo-token-')) {
      const userId = token.split('-')[2];

      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return NextResponse.json(
          { success: false, message: 'Invalid token format' },
          { status: 401 }
        );
      }

      const user = await User.findById(userId).select('-password'); // Exclude password
      
      if (user) {
        return NextResponse.json({
          success: true,
          user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role
          }
        });
      }
    }
    
    return NextResponse.json(
      { success: false, message: 'Invalid token' },
      { status: 401 }
    );
  } catch (error) {
    console.error('Verify API error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
