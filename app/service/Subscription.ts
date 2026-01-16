import { prisma } from "@/app/lib/prisma";
import LicenceKeyService from "./Licence";

class UserSubscriptionService {

  private licenceKeyService = new LicenceKeyService();

  /* =========================
     CREAR SUBSCRIPCIÓN (POST-PAGO)
  ========================== */
  async createSubscription(data: {
    userId: number;
    planId: number;
    hardwareId: string;
    paymentProvider?: string;
    paymentRef?: string;
    isAutoRenew?: boolean;
  }) {

    const plan = await prisma.plan.findUnique({
      where: { id: data.planId },
    });

    if (!plan || !plan.isActive) {
      throw new Error("Plan inválido o inactivo");
    }

    // Crear licence key
    const licenceKey = await this.licenceKeyService.createLicenceKey();

    const startsAt = new Date();

    let expiresAt: Date;

    if (plan.isLifetime) {
      // Lifetime: 100 años 😄
      expiresAt = new Date(startsAt);
      expiresAt.setFullYear(expiresAt.getFullYear() + 100);
    } else {
      expiresAt = new Date(startsAt);
      expiresAt.setDate(expiresAt.getDate() + plan.periodDays);
    }

    return prisma.userSubscription.create({
      data: {
        userId: data.userId,
        planId: plan.id,
        licenceKeyId: licenceKey.id,

        startsAt,
        expiresAt,

        status: "ACTIVE",
        isAutoRenew: data.isAutoRenew ?? plan.isRecurring,

        hardwareId: data.hardwareId,
        maxDevices: plan.maxDevices,

        paymentProvider: data.paymentProvider,
        paymentRef: data.paymentRef,
      },
      include: {
        plan: true,
        licenceKey: true,
      },
    });
  }

  /* =========================
     CANCELAR / REVOCAR
  ========================== */
  async revokeSubscription(
    subscriptionId: number,
    reason?: string
  ) {
    return prisma.userSubscription.update({
      where: { id: subscriptionId },
      data: {
        status: "REVOKED",
        revokedAt: new Date(),
        revokeReason: reason,
        isAutoRenew: false,
      },
    });
  }

  /* =========================
     RENOVAR SUBSCRIPCIÓN
  ========================== */
  async renewSubscription(subscriptionId: number) {
    const sub = await prisma.userSubscription.findUnique({
      where: { id: subscriptionId },
      include: { plan: true },
    });

    if (!sub) throw new Error("Suscripción no encontrada");

    const newExpiresAt = new Date(sub.expiresAt);
    newExpiresAt.setDate(
      newExpiresAt.getDate() + sub.plan.periodDays
    );

    return prisma.userSubscription.update({
      where: { id: subscriptionId },
      data: {
        expiresAt: newExpiresAt,
        renewedAt: new Date(),
        status: "ACTIVE",
      },
    });
  }

  /* =========================
     LISTAR SUSCRIPCIONES DE USUARIO
  ========================== */
  getUserSubscriptions(userId: number) {
    return prisma.userSubscription.findMany({
      where: { userId },
      include: {
        plan: true,
        licenceKey: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }
}

export default UserSubscriptionService;
