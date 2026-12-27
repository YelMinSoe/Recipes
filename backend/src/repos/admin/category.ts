import { prisma } from "../../lib/prisma";

export const CategoryRepos = {
  edit: async (id: string) => {
    return await prisma.category.findUnique({
      where: { id },
      select: { id: true, name: true },
    });
  },
  findByName: async (name: string) => {
    return await prisma.category.findFirst({
      where: { name: { equals: name, mode: "insensitive" } },
    });
  },
  build: async (name: string) => {
    return prisma.category.create({ data: { name } });
  },
  modify: async (categoryId: string, name: string) => {
    return await prisma.category.update({
      where: { id: categoryId },
      data: { name },
    });
  },
  findById: async (categoryId: string) => {
    return await prisma.category.findUnique({ where: { id: categoryId } });
  },
  drop: async (categoryId: string) => {
    return await prisma.category.delete({ where: { id: categoryId } });
  },
};
