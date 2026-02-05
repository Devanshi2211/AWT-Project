// API Route: GET /api/incomes, POST /api/incomes
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/incomes - Get all incomes (filtered by user role)
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Build where clause based on user role
    const where: any = user.role === 'ADMIN' ? {} : { userId: user.userId };

    // Get incomes with relations
    const [incomes, total] = await Promise.all([
      prisma.income.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true,
            },
          },
          people: {
            select: {
              id: true,
              name: true,
            },
          },
          project: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          incomeDate: 'desc',
        },
      }),
      prisma.income.count({ where }),
    ]);

    return NextResponse.json({
      incomes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get incomes error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/incomes - Create a new income
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      peopleId,
      projectId,
      amount,
      description,
      incomeDate,
    } = body;

    // Validation
    if (!amount) {
      return NextResponse.json(
        { error: 'Amount is required' },
        { status: 400 }
      );
    }

    // Create income
    const income = await prisma.income.create({
      data: {
        userId: user.userId,
        peopleId: peopleId || null,
        projectId: projectId || null,
        amount: parseFloat(amount),
        description: description || null,
        incomeDate: incomeDate ? new Date(incomeDate) : new Date(),
      },
      include: {
        project: true,
        people: true,
      },
    });

    return NextResponse.json({ income }, { status: 201 });
  } catch (error) {
    console.error('Create income error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
