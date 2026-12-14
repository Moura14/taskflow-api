
import "dotenv/config";
import prismaModule from "../../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const { PrismaClient } = prismaModule;

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

export const prisma = new PrismaClient({
  adapter,
});
