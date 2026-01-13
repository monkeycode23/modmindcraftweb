import { prisma } from "@/app/lib/prisma";
import crypto from "crypto";

class LicenceKeyService {

  /* =========================
     GENERAR HASH
  ========================== */
  generateKey(): string {
    return crypto.randomBytes(32).toString("hex");
  }

  /* =========================
     CREAR LICENCE KEY
  ========================== */
  async createLicenceKey() {
    const key = this.generateKey();

    return prisma.licenceKey.create({
      data: { key },
    });
  }

  /* =========================
     VALIDAR LICENCE KEY
  ========================== */
  async validateKey(key: string) {
    return prisma.licenceKey.findUnique({
      where: { key },
      include: {
        subscriptions: {
          where: { status: "ACTIVE" },
          include: { plan: true },
        },
      },
    });
  }
}

export default LicenceKeyService;
