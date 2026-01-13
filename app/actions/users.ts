"use server"
import { cookies } from "next/headers";
import { decrypt } from "../lib/session";

import UserService from "../service/User";


import { PayloadUser } from "../types/general";



export async function getNotificationsAction(
  userId: number,
  page = 1
) {
  return prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 5,
    skip: (page - 1) * 5,
  });
}




export async function getVerifyUser() {
 
  const cookie = await cookies()
  const session = cookie.get('session')?.value

  if(!session) return null

    const payload = await decrypt(session ) as PayloadUser

    if(!payload?.id) return null
      
    return payload
    
}


export async function editUserAction(formData: FormData) {
  try {
    const id = Number(formData.get("id"));
    const email = formData.get("email") as string | null;

    if (!id) throw new Error("Invalid user id");

    const user = await prisma.user.update({
      where: { id },
      data: {
        email: email ?? undefined,
      },
    });

    return { data: user };
  } catch (error) {
    console.error("editUserAction", error);
    return { error: "Error updating user" };
  }
}



export async function getUserByFilterAction(filter: {
  username?: string;
  email?: string;
}) {
  return prisma.user.findFirst({
    where: filter,
    select: {
      id: true,
      username: true,
      email: true,
      avatarUrl: true,
    },
  });
}

export async function getUserByIdAction(userId: number) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      username: true,
      email: true,
      avatarUrl: true,
    },
  });
}

export async function getUserFromSession() {
    "use server" // ⚡ para que Next.js no lo cachee en el layout
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) return null;

  const payload = await decrypt(session);
  if (!payload?.id) return null;

  return payload;
}

export async function getUsersAction() {
  try {
    return prisma.user.findMany({
      take: 50,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error("getUsersAction", error);
    throw new Error("No se pudieron obtener los usuarios");
  }
}
