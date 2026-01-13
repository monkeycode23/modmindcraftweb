"use server";

import { LoginFormSchema, SignupFormSchema, FormState } from "@/app/validation/auth.schema";
import { createSession, deleteSession } from "@/app/lib/session";
import { redirect } from "next/navigation";
import bcrypt from "bcrypt";
import { prisma } from "@/app/lib/prisma";



export async function login(
  state: FormState,
  formData: FormData
): Promise<FormState> {
  try {
   
    const validatedFields = LoginFormSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { email, password } = validatedFields.data;

   
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return {
        errors: {
          email: ["Email o contraseña incorrectos."],
          password: ["Email o contraseña incorrectos."],
        },
      };
    }

   
    const validPassword = await bcrypt.compare(password, user.passwordHash);

    if (!validPassword) {
      return {
        errors: {
          email: ["Email o contraseña incorrectos."],
          password: ["Email o contraseña incorrectos."],
        },
      };
    }

    
    await createSession({
      id: user.id,
      email: user.email,
      username: user.username,
      role: user.role,
      avatar: user.avatarUrl,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
      data: {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
    };
  } catch (error) {
    console.error("❌ Login error:", error);
    return {
      errors: {
        server: ["Ocurrió un error inesperado. Intenta de nuevo."],
      },
    };
  }

  redirect("/dashboard");
}


export async function register(
  state: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    
    const validatedFields = SignupFormSchema.safeParse({
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { username, email, password } = validatedFields.data;

    
    const exists = await prisma.user.findUnique({
      where: { email },
    });

    if (exists) {
      return {
        errors: {
          email: ["Este email ya está en uso."],
        },
      };
    }

    
    const passwordHash = await bcrypt.hash(password, 10);

   
    const user = await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
        role: "ADMIN", 
      },
    });

   
    await createSession({
      id: user.id,
      email: user.email,
      username: user.username,
      role: user.role,
      avatar: user.avatarUrl,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
      data: {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
      message: "Usuario registrado correctamente",
    };
  } catch (error) {
    console.error("❌ Signup error:", error);
    return {
      errors: {
        general: ["Ocurrió un error al crear el usuario."],
      },
    };
  }

  redirect("/dashboard");
}



export async function logout() {
  await deleteSession();
  redirect("/auth/login");
}