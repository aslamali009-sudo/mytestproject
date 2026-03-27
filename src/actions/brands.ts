"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getBrands() {
  return await prisma.brand.findMany({
    orderBy: { createdAt: "asc" }
  });
}

export async function createBrand(data: {
  name: string;
  category: string;
  tagline: string;
  description: string;
  details: string;
  image: string;
  website?: string;
  presence?: string;
}) {
  const brand = await prisma.brand.create({
    data
  });
  revalidatePath("/brands");
  revalidatePath("/admin/brands");
  return brand;
}

export async function updateBrand(id: string, data: Partial<{
  name: string;
  category: string;
  tagline: string;
  description: string;
  details: string;
  image: string;
  website: string;
  presence: string;
}>) {
  const brand = await prisma.brand.update({
    where: { id },
    data
  });
  revalidatePath("/brands");
  revalidatePath("/admin/brands");
  return brand;
}

export async function deleteBrand(id: string) {
  await prisma.brand.delete({
    where: { id }
  });
  revalidatePath("/brands");
  revalidatePath("/admin/brands");
}
