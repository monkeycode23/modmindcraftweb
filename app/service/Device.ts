import { prisma } from "@/app/lib/prisma";

class SubscriptionDeviceService {

  async registerDevice(data: {
    licenceKey: string;
    hardwareId: string;
    deviceName?: string;
  }) {
    // 1️⃣ Buscar licencia activa
    const licence = await prisma.licenceKey.findUnique({
      where: { key: data.licenceKey },
      include: {
        subscriptions: {
          where: {
            status: "ACTIVE",
            expiresAt: { gt: new Date() },
          },
          include: {
            devices: { where: { isActive: true } },
          },
        },
      },
    });

    if (!licence || licence.subscriptions.length === 0) {
      throw new Error("Licencia inválida o expirada");
    }

    const subscription = licence.subscriptions[0];

    // 2️⃣ Ver si el dispositivo ya existe
    const existingDevice = subscription.devices.find(
      d => d.hardwareId === data.hardwareId
    );

    if (existingDevice) {
      // Solo actualizamos lastUsedAt
      return prisma.subscriptionDevice.update({
        where: { id: existingDevice.id },
        data: { lastUsedAt: new Date() },
      });
    }

    // 3️⃣ Validar límite de dispositivos
    if (subscription.devices.length >= subscription.maxDevices) {
      throw new Error("Límite de dispositivos alcanzado");
    }

    // 4️⃣ Registrar nuevo dispositivo
    return prisma.subscriptionDevice.create({
      data: {
        userSubscriptionId: subscription.id,
        hardwareId: data.hardwareId,
        deviceName: data.deviceName,
        lastUsedAt: new Date(),
      },
    });
  }

  /* =========================
     VALIDAR DISPOSITIVO
  ========================== */
  async validateDevice(
    licenceKey: string,
    hardwareId: string
  ) {
    const device = await prisma.subscriptionDevice.findFirst({
      where: {
        hardwareId,
        isActive: true,
        subscription: {
          status: "ACTIVE",
          expiresAt: { gt: new Date() },
          licenceKey: { key: licenceKey },
        },
      },
      include: {
        subscription: {
          include: { plan: true },
        },
      },
    });

    if (!device) {
      throw new Error("Dispositivo no autorizado");
    }

    await prisma.subscriptionDevice.update({
      where: { id: device.id },
      data: { lastUsedAt: new Date() },
    });

    return device;
  }

  /* =========================
     REVOCAR DISPOSITIVO
  ========================== */
  revokeDevice(deviceId: number) {
    return prisma.subscriptionDevice.update({
      where: { id: deviceId },
      data: { isActive: false },
    });
  }
}

export default SubscriptionDeviceService;
