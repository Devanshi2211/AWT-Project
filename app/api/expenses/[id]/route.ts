// API Route: PUT /api/expenses/[id], DELETE /api/expenses/[id]
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// PUT /api/expenses/[id] - Update an expense
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const expenseId = parseInt(id);

    if (isNaN(expenseId)) {
      return NextResponse.json({ error: 'Invalid expense ID' }, { status: 400 });
    }

    // Check if expense exists and user has permission
    const existingExpense = await prisma.expense.findUnique({
      where: { id: expenseId },
    });

    if (!existingExpense) {
      return NextResponse.json({ error: 'Expense not found' }, { status: 404 });
    }

    // Normal users can only update their own expenses
    if (user.role !== 'ADMIN' && existingExpense.userId !== user.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const {
      peopleId,
      categoryId,
      subCategoryId,
      projectId,
      amount,
      description,
      expenseDate,
      receiptUrl,
    } = body;

    // Verify category if provided
    if (categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: categoryId },
      });

      if (!category) {
        return NextResponse.json(
          { error: 'Category not found' },
          { status: 404 }
        );
      }
    }

    // Verify subcategory if provided
    if (subCategoryId && categoryId) {
      const subCategory = await prisma.subCategory.findUnique({
        where: { id: subCategoryId },
      });

      if (!subCategory || subCategory.categoryId !== categoryId) {
        return NextResponse.json(
          { error: 'Invalid subcategory' },
          { status: 400 }
        );
      }
    }

    // Update expense
    const expense = await prisma.expense.update({
      where: { id: expenseId },
      data: {
        peopleId: peopleId !== undefined ? (peopleId || null) : undefined,
        categoryId: categoryId || undefined,
        subCategoryId: subCategoryId !== undefined ? (subCategoryId || null) : undefined,
        projectId: projectId !== undefined ? (projectId || null) : undefined,
        amount: amount !== undefined ? parseFloat(amount) : undefined,
        description: description !== undefined ? description : undefined,
        expenseDate: expenseDate ? new Date(expenseDate) : undefined,
        receiptUrl: receiptUrl !== undefined ? receiptUrl : undefined,
      },
      include: {
        category: true,
        subCategory: true,
        project: true,
        people: true,
      },
    });

    return NextResponse.json({ expense });
  } catch (error) {
    console.error('Update expense error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/expenses/[id] - Delete an expense
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const expenseId = parseInt(id);

    if (isNaN(expenseId)) {
      return NextResponse.json({ error: 'Invalid expense ID' }, { status: 400 });
    }

    // Check if expense exists and user has permission
    const existingExpense = await prisma.expense.findUnique({
      where: { id: expenseId },
    });

    if (!existingExpense) {
      return NextResponse.json({ error: 'Expense not found' }, { status: 404 });
    }

    // Normal users can only delete their own expenses
    if (user.role !== 'ADMIN' && existingExpense.userId !== user.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    await prisma.expense.delete({
      where: { id: expenseId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete expense error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
