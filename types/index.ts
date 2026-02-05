// Type definitions for the application

export interface User {
  id: number;
  email: string;
  name: string | null;
  role: 'ADMIN' | 'USER';
  createdAt: Date;
  updatedAt: Date;
}

export interface Expense {
  id: number;
  userId: number;
  peopleId: number | null;
  categoryId: number;
  subCategoryId: number | null;
  projectId: number | null;
  amount: number;
  description: string | null;
  expenseDate: Date;
  receiptUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  people?: {
    id: number;
    name: string;
  } | null;
  category?: {
    id: number;
    name: string;
  };
  subCategory?: {
    id: number;
    name: string;
  } | null;
  project?: {
    id: number;
    name: string;
  } | null;
}

export interface Income {
  id: number;
  userId: number;
  peopleId: number | null;
  projectId: number | null;
  amount: number;
  description: string | null;
  incomeDate: Date;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  people?: {
    id: number;
    name: string;
  } | null;
  project?: {
    id: number;
    name: string;
  } | null;
}

export interface Category {
  id: number;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubCategory {
  id: number;
  categoryId: number;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  category?: Category;
}

export interface Project {
  id: number;
  name: string;
  description: string | null;
  status: string | null;
  startDate: Date | null;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface People {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  createdAt: Date;
  updatedAt: Date;
}
