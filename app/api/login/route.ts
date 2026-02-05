// API Route: POST /api/login
import { NextRequest } from 'next/server';
import { authenticateUser, createAuthResponse } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return Response.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const result = await authenticateUser(email, password);

    if (!result) {
      return Response.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    return createAuthResponse(
      {
        success: true,
        user: result.user,
      },
      result.token
    );
  } catch (error) {
    console.error('Login error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
