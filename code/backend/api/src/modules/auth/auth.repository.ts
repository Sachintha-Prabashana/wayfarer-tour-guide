import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { UserSession } from '../../core/database/prisma/generated/client';

export interface CreateSessionData {
  userId: number;
  refreshTokenHash: string;
  expiresAt: Date;
  ipAddress?: string;
  deviceName?: string;
  deviceType?: string;
  location?: string;
}

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createSession(data: CreateSessionData): Promise<UserSession> {
    return this.prisma.userSession.create({
      data: {
        userId: data.userId,
        refreshTokenHash: data.refreshTokenHash,
        expiresAt: data.expiresAt,
        ipAddress: data.ipAddress,
        deviceName: data.deviceName,
        deviceType: data.deviceType,
        location: data.location,
      },
    });
  }

  async findSessionByTokenHash(refreshTokenHash: string): Promise<UserSession | null> {
    return this.prisma.userSession.findUnique({
      where: { refreshTokenHash },
    });
  }

  async revokeSession(id: number): Promise<UserSession> {
    return this.prisma.userSession.update({
      where: { id },
      data: { revokedAt: new Date() },
    });
  }

  async revokeAllUserSessions(userId: number): Promise<{ count: number }> {
    return this.prisma.userSession.updateMany({
      where: {
        userId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }

  async findActiveSessionsByUserId(userId: number): Promise<UserSession[]> {
    return this.prisma.userSession.findMany({
      where: {
        userId,
        revokedAt: null,
        expiresAt: {
          gt: new Date(),
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async revokeUserSessionById(userId: number, id: number): Promise<{ count: number }> {
    return this.prisma.userSession.updateMany({
      where: {
        id,
        userId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }

  async deleteExpiredSessions(): Promise<{ count: number }> {
    return this.prisma.userSession.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(),
        },
      },
    });
  }
}
