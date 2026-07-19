/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { PrismaClient, CompanyRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('password123', salt);

  // 1. Clean existing records (order matters due to FK constraints)
  await prisma.companyMember.deleteMany({});
  await prisma.company.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('Seeding users...');
  const userAdmin = await prisma.user.create({
    data: {
      email: 'admin@keystone.dev',
      passwordHash,
      firstName: 'John',
      lastName: 'Doe',
    },
  });

  const userMember = await prisma.user.create({
    data: {
      email: 'member@keystone.dev',
      passwordHash,
      firstName: 'Jane',
      lastName: 'Smith',
    },
  });

  console.log('Seeding companies...');
  const acme = await prisma.company.create({
    data: { name: 'Acme Construction Inc', slug: 'acme' },
  });

  const buildcorp = await prisma.company.create({
    data: { name: 'BuildCorp Global', slug: 'buildcorp' },
  });

  console.log('Assigning memberships...');

  await prisma.companyMember.create({
    data: {
      companyId: acme.id,
      userId: userAdmin.id,
      role: CompanyRole.ADMIN,
    },
  });

  await prisma.companyMember.create({
    data: {
      companyId: buildcorp.id,
      userId: userAdmin.id,
      role: CompanyRole.MANAGER,
    },
  });

  await prisma.companyMember.create({
    data: {
      companyId: acme.id,
      userId: userMember.id,
      role: CompanyRole.MEMBER,
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log(`  Workspace: acme  (admin: admin@keystone.dev / password123)`);
  console.log(`  Workspace: buildcorp (manager: admin@keystone.dev)`);
}

main()
  .catch((e: unknown) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
