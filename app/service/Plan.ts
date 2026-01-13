import { prisma } from "@/app/lib/prisma";

class PlanService {

 
  getPlanById(planId: number) {
    return prisma.plan.findUnique({
      where: { id: planId },
      include: {
        features: true,
        media: {
          include: { media: true },
        },
      },
    });
  }

  async listPlans(
    filter: {
      name?: string;
      isActive?: boolean;
      isLifetime?: boolean;
      term?: string;
    } = {},
    pagination: { page: number; limit: number } = { page: 1, limit: 10 }
  ) {
    const { page, limit } = pagination;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filter.name) {
      where.name = { contains: filter.name, mode: "insensitive" };
    }

    if (filter.isActive !== undefined) {
      where.isActive = filter.isActive;
    }

    if (filter.isLifetime !== undefined) {
      where.isLifetime = filter.isLifetime;
    }

    if (filter.term) {
      where.term = filter.term;
    }

    const plans = await prisma.plan.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        features: true,
        media: {
          include: { media: true },
        },
      },
    });

    const total = await prisma.plan.count({ where });

    return {
      plans,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  createPlan(data: {
    name: string;
    description: string;
    price?: number;
    currency?: string;
    term?: any;
    periodDays: number;
    isLifetime?: boolean;
    isRecurring?: boolean;
    trialDays?: number;
    maxDevices?: number;
    maxProjects?: number;
    maxRequests?: number;
    featureIds?: number[];
  }) {
    return prisma.plan.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        currency: data.currency,
        term: data.term,
        periodDays: data.periodDays,
        isLifetime: data.isLifetime ?? false,
        isRecurring: data.isRecurring ?? true,
        trialDays: data.trialDays ?? 0,
        maxDevices: data.maxDevices ?? 1,
        maxProjects: data.maxProjects,
        maxRequests: data.maxRequests ?? 2000,

        features: data.featureIds
          ? {
              connect: data.featureIds.map(id => ({ id })),
            }
          : undefined,
      },
      include: {
        features: true,
        media: {
          include: { media: true },
        },
      },
    });
  }

  updatePlan(
    planId: number,
    data: {
      name?: string;
      description?: string;
      price?: number;
      currency?: string;
      term?: any;
      periodDays?: number;
      isLifetime?: boolean;
      isRecurring?: boolean;
      trialDays?: number;
      maxDevices?: number;
      maxProjects?: number;
      maxRequests?: number;
      isActive?: boolean;
      featureIds?: number[];
    }
  ) {
    return prisma.plan.update({
      where: { id: planId },
      data: {
        ...data,
        features: data.featureIds
          ? {
              set: data.featureIds.map(id => ({ id })),
            }
          : undefined,
      },
      include: {
        features: true,
        media: {
          include: { media: true },
        },
      },
    });
  }

  /* =========================
     ELIMINAR PLAN
  ========================== */
  deletePlan(planId: number) {
    return prisma.plan.delete({
      where: { id: planId },
    });
  }


  addPlanMedia(planId: number, mediaId: number) {
    return prisma.planMedia.create({
      data: {
        planId,
        mediaId,
      },
    });
  }

  removePlanMedia(planId: number, mediaId: number) {
    return prisma.planMedia.delete({
      where: {
        planId_mediaId: {
          planId,
          mediaId,
        },
      },
    });
  }
}

export default PlanService;
