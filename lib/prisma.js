// lib/prisma.js
import { PrismaClient } from "@prisma/client";

let globalForPrisma = globalThis;
if (!globalForPrisma.__prisma) {
  globalForPrisma.__prisma = new PrismaClient();
}
const prisma = globalForPrisma.__prisma;

export default prisma;
