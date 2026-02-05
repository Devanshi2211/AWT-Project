// Seed script for initial data
// Run with: npx tsx prisma/seed.ts

import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'ADMIN',
      name: 'Administrator',
    },
  });

  console.log('Created admin user:', admin.email);

  // Create normal user
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      password: userPassword,
      role: 'USER',
      name: 'Normal User',
    },
  });

  console.log('Created normal user:', user.email);

  // Create categories
  const travelCategory = await prisma.category.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'Travel',
      description: 'Travel-related expenses',
    },
  });

  const mealsCategory = await prisma.category.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      name: 'Meals',
      description: 'Meal and food expenses',
    },
  });

  const officeCategory = await prisma.category.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      name: 'Office Supplies',
      description: 'Office equipment and supplies',
    },
  });

  console.log('Created categories');

  // Create subcategories
  await prisma.subCategory.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      categoryId: travelCategory.id,
      name: 'Flight',
      description: 'Air travel expenses',
    },
  });

  await prisma.subCategory.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      categoryId: travelCategory.id,
      name: 'Hotel',
      description: 'Accommodation expenses',
    },
  });

  await prisma.subCategory.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      categoryId: mealsCategory.id,
      name: 'Business Lunch',
      description: 'Business meal expenses',
    },
  });

  console.log('Created subcategories');

  // Create project
  const project = await prisma.project.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'Project Alpha',
      description: 'Main project',
      status: 'ACTIVE',
      startDate: new Date('2024-01-01'),
    },
  });

  console.log('Created project:', project.name);

  console.log('Seeding completed!');
  console.log('\nDefault credentials:');
  console.log('Admin: admin@example.com / admin123');
  console.log('User: user@example.com / user123');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
