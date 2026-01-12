import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.navigation.create({ data: { title: 'Books', slug: 'books' } });
  // Add sample categories/products
}

main().catch((e) => console.error(e)).finally(() => prisma.$disconnect());