import { Injectable } from '@nestjs/common';
import { PrismaService } from "../../core/database/prisma.service";
import { User } from "../../core/database/prisma/generated/client"
import { Role } from "../../common/enums/index.js";

export interface CreateUserData {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role?: string;
}

@Injectable()
export class UserRepository {
    constructor(private readonly prisma: PrismaService) {}

    async findByEmail(email: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { email },
        });
    }

    async findById(id: number): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { id },
        });
    }

    async create(data: CreateUserData): Promise<User> {
        return this.prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: data.password,
                phone: data.phone,
                role: data.role || Role.TOURIST, // Default role is TOURIST
            },
        });
    }
}