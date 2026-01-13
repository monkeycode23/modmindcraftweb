import bcrypt from "bcrypt";
import { prisma } from "@/prisma/client";
import { User as UserDef, UserServiceInterface } from "../types/general";

class UserService implements UserServiceInterface {
  id?: number;
  username?: string;
  email?: string;
  password?: string;
  role?: string;

  constructor({ id, username, email, password, role }: UserDef) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.password = password;
    this.role = role;
  }

  // 🏠 Rooms del usuario
  async getUserRooms() {
    if (!this.id) throw new Error("User id required");

    const user = await prisma.user.findUnique({
      where: { id: this.id },
      include: {
        rooms: {
          take: 20,
        },
      },
    });

    if (!user) throw new Error("User not found");
    return user.rooms;
  }

 
  async getUserByFilter(filter: any): Promise<UserDef> {
    const user = await prisma.user.findFirst({
      where: filter,
    });

    if (!user) throw new Error("This user doesn't exist");

    return this.mapUser(user);
  }

  
  async getUserById(userId: number): Promise<UserDef> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) throw new Error("This user doesn't exist");
    return this.mapUser(user);
  }

 
  async getNotifications(page = 1): Promise<any[]> {
    if (!this.id) throw new Error("User id required");

    return prisma.notification.findMany({
      where: { userId: this.id },
      orderBy: { createdAt: "desc" },
      take: 5,
      skip: (page - 1) * 5,
    });
  }

 
  async login(): Promise<UserDef> {
    if (!this.email || !this.password) {
      throw new Error("Email and password required");
    }

    const user = await prisma.user.findUnique({
      where: { email: this.email },
    });

    if (!user) throw new Error("credentials: User not found");

    const valid = await bcrypt.compare(this.password, user.passwordHash);
    if (!valid) throw new Error("credentials: Invalid password");

    return this.mapUser(user);
  }

 
  async register(): Promise<UserDef> {
    if (!this.email || !this.password) {
      throw new Error("Email and password required");
    }

    const exists = await prisma.user.findUnique({
      where: { email: this.email },
    });

    if (exists) throw new Error("Email already in use");

    const passwordHash = await bcrypt.hash(this.password, 10);

    const user = await prisma.user.create({
      data: {
        username: this.username,
        email: this.email,
        passwordHash,
        role: this.role ?? "USER",
      },
    });

    return this.mapUser(user);
  }

  
  private mapUser(user: any): UserDef {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      verified: user.verifiedEmail,
      avatar: user.avatarUrl,
    };
  }
}

export default UserService;
