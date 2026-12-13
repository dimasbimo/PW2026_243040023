"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { DEFAULT_NOTE_CATEGORY, NOTE_CATEGORIES } from "@/lib/note-category";
import { prisma } from "@/lib/prisma";

function readText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function readNoteId(formData: FormData) {
  const id = Number(readText(formData, "id"));
  return Number.isInteger(id) && id > 0 && id <= 2_147_483_647 ? id : null;
}

function handleMissingNote(error: unknown) {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2025") {
    throw error;
  }
}

export async function getNotes() {
  return prisma.note.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });
}

export async function createNote(formData: FormData) {
  const title = readText(formData, "title");
  const content = readText(formData, "content");
  if (!title || !content) return;

  const requestedCategory = readText(formData, "category").toLowerCase();
  const category = NOTE_CATEGORIES.find((option) => option.toLowerCase() === requestedCategory)
    ?? DEFAULT_NOTE_CATEGORY;

  await prisma.note.create({ data: { title, content, category } });
  revalidatePath("/");
}

export async function updateNote(formData: FormData) {
  const id = readNoteId(formData);
  const title = readText(formData, "title");
  const content = readText(formData, "content");
  if (id === null || !title || !content) return;

  await prisma.note.update({ where: { id }, data: { title, content } }).catch(handleMissingNote);
  revalidatePath("/");
}

export async function deleteNote(formData: FormData) {
  const id = readNoteId(formData);
  if (id === null) return;

  await prisma.note.delete({ where: { id } }).catch(handleMissingNote);
  revalidatePath("/");
}
