import "dotenv/config";
import { PrismaClient } from "../generated/client/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const org = await prisma.organization.create({
    data: {
      name: "Demo Flight Club",
      orgType: "CLUB",
    },
  });

  await prisma.user.create({
    data: {
      email: "admin@demo.com",
      fullName: "Demo Admin",
      role: "ORG_ADMIN",
      organizationId: org.id,
    },
  });

  await prisma.aircraft.create({
    data: {
      tailNumber: "N182KT",
      manufacturer: "Cessna",
      model: "182T",
      yearOfManufacture: 2006,
      status: "ACTIVE",
      organizationId: org.id,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });