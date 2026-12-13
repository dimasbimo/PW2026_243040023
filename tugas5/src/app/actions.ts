"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function readBuku(formData: FormData) {
  const judul = formData.get("judul");
  const penulis = formData.get("penulis");
  const status = formData.get("tersedia");
  if (typeof judul !== "string" || typeof penulis !== "string") return null;
  if (status !== "true" && status !== "false") return null;

  const judulBersih = judul.trim();
  const penulisBersih = penulis.trim();
  if (!judulBersih || judulBersih.length > 120 || !penulisBersih || penulisBersih.length > 120) {
    return null;
  }

  return { judul: judulBersih, penulis: penulisBersih, tersedia: status === "true" };
}

function readId(formData: FormData) {
  const value = formData.get("id");
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null;

  const id = Number(value);
  return id > 0 && id <= 2_147_483_647 ? id : null;
}

function handleMissingBuku(error: unknown) {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2025") {
    throw error;
  }
}

export async function getBuku(cari: string) {
  const kataKunci = cari.trim().replace(/[\\%_]/g, "\\$&");

  return prisma.buku.findMany({
    where: kataKunci
      ? {
          OR: [
            { judul: { contains: kataKunci, mode: "insensitive" } },
            { penulis: { contains: kataKunci, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });
}

export async function createBuku(formData: FormData) {
  const data = readBuku(formData);
  if (!data) return;

  await prisma.buku.create({ data });
  revalidatePath("/");
}

export async function updateBuku(formData: FormData) {
  const id = readId(formData);
  const data = readBuku(formData);
  if (id === null || !data) return;

  await prisma.buku.update({ where: { id }, data }).catch(handleMissingBuku);
  revalidatePath("/");
}

export async function deleteBuku(formData: FormData) {
  const id = readId(formData);
  if (id === null) return;

  await prisma.buku.delete({ where: { id } }).catch(handleMissingBuku);
  revalidatePath("/");
}
