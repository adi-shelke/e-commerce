"use server";

import prisma from "@/lib/prisma";

export async function getProducts({
  categoryId,
  search,
  sortBy = "createdAt",
  order = "desc",
  limit = 12,
  page = 1,
}: {
  categoryId?: string;
  search?: string;
  sortBy?: string;
  order?: "asc" | "desc";
  limit?: number;
  page?: number;
} = {}) {
  try {
    const skip = (page - 1) * limit;

    const where: any = {
      published: true,
    };

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { tags: { has: search } },
      ];
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: {
            select: {
              name: true,
              slug: true,
            },
          },
          images: {
            orderBy: {
              order: "asc",
            },
            take: 1,
          },
        },
        orderBy: {
          [sortBy]: order,
        },
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    return {
      products,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
        limit,
      },
    };
  } catch (error) {
    console.error("Error fetching products:", error);
    throw new Error("Failed to fetch products");
  }
}

export async function getProductBySlug(slug: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        images: {
          orderBy: {
            order: "asc",
          },
        },
        reviews: {
          include: {
            user: {
              select: {
                name: true,
                image: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!product) {
      return null;
    }

    // Increment view count
    await prisma.product.update({
      where: { id: product.id },
      data: {
        views: {
          increment: 1,
        },
      },
    });

    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    throw new Error("Failed to fetch product");
  }
}

export async function getFeaturedProducts(limit = 8) {
  try {
    const products = await prisma.product.findMany({
      where: {
        featured: true,
        published: true,
      },
      include: {
        category: {
          select: {
            name: true,
            slug: true,
          },
        },
        images: {
          orderBy: {
            order: "asc",
          },
          take: 1,
        },
      },
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    });

    return products;
  } catch (error) {
    console.error("Error fetching featured products:", error);
    throw new Error("Failed to fetch featured products");
  }
}

export async function getRelatedProducts(
  productId: string,
  categoryId: string,
  limit = 4
) {
  try {
    const products = await prisma.product.findMany({
      where: {
        categoryId,
        published: true,
        id: {
          not: productId,
        },
      },
      include: {
        category: {
          select: {
            name: true,
            slug: true,
          },
        },
        images: {
          orderBy: {
            order: "asc",
          },
          take: 1,
        },
      },
      take: limit,
      orderBy: {
        salesCount: "desc",
      },
    });

    return products;
  } catch (error) {
    console.error("Error fetching related products:", error);
    return [];
  }
}

export async function getCategories() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    return categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw new Error("Failed to fetch categories");
  }
}
