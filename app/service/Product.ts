
import { prisma } from "@/app/lib/prisma";

class ProductService {


  
  getProductById(productId: number) {
  return prisma.product.findUnique({
    where: { id: productId },
    include: {
      features: true,
      media: {
        include: { media: true },
      },
    },
  });
}

async listProducts(
  filter: { name?: string; version?: string } = {}, 
  pagination: { page: number; limit: number } = { page: 1, limit: 10 }
) {
  const { page, limit } = pagination
  const skip = (page - 1) * limit

  // Construimos filtros dinámicos
  const where: any = {}
  if (filter.name) {
    where.name = { contains: filter.name, mode: "insensitive" } // búsqueda parcial
  }
  if (filter.version) {
    where.version = { contains: filter.version, mode: "insensitive" }
  }

  // Consultamos productos
  const products = await prisma.product.findMany({
    where,
    skip,
    take: limit,
    orderBy: { createdAt: "desc" },
    include: {
      features: true,
      media: { include: { media: true } },
    },
  })

  // Opcional: contar total para frontend (paginación)
  const total = await prisma.product.count({ where })

  return {
    products,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  }
}


 addProductMedia(
  productId: number,
  mediaId: number
) {
  return prisma.productMedia.create({
    data: {
      productId,
      mediaId,
    },
  });
}


 removeProductMedia(
  productId: number,
  mediaId: number
) {
  return prisma.productMedia.delete({
    where: {
      productId_mediaId: {
        productId,
        mediaId,
      },
    },
  });
}

 createProduct(data: {
  name: string;
  description: string;
  version: string;
  licenceReq?: boolean;
  url?: string;
  featureIds?: number[];
}) {
  return prisma.product.create({
    data: {
      name: data.name,
      description: data.description,
      version: data.version,
      licenceReq: data.licenceReq ?? false,
      url: data.url,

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


 updateProduct(
  productId: number,
  data: {
    name?: string;
    description?: string;
    version?: string;
    licenceReq?: boolean;
    url?: string;
    featureIds?: number[];
  }
) {
  return prisma.product.update({
    where: { id: productId },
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



 deleteProduct(productId: number) {
  return prisma.product.delete({
    where: { id: productId },
  });
}



}


export default ProductService