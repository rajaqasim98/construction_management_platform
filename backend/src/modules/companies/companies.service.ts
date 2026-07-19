import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import type { Company, CompanyMember } from '@prisma/client';
import { CompanyRole } from '@prisma/client';

@Injectable()
export class CompaniesService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Company | null> {
    return this.prisma.db.company.findUnique({ where: { id } });
  }

  async findBySlug(slug: string): Promise<Company | null> {
    return this.prisma.db.company.findUnique({ where: { slug } });
  }

  async create(
    name: string,
    slug: string,
    ownerUserId: string,
  ): Promise<Company> {
    const existing = await this.findBySlug(slug);
    if (existing) {
      throw new ConflictException(
        'A company with this URL slug already exists',
      );
    }

    return this.prisma.db.$transaction(async (tx) => {
      const company = await tx.company.create({ data: { name, slug } });
      await tx.companyMember.create({
        data: {
          companyId: company.id,
          userId: ownerUserId,
          role: CompanyRole.ADMIN,
        },
      });
      return company;
    });
  }

  async getMembers(companyId: string) {
    return this.prisma.db.companyMember.findMany({
      where: { companyId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            isActive: true,
          },
        },
      },
    });
  }

  async addMember(
    companyId: string,
    userId: string,
    role: CompanyRole,
  ): Promise<CompanyMember> {
    const existingUser = await this.prisma.db.user.findUnique({
      where: { id: userId },
    });
    if (!existingUser) throw new NotFoundException('User not found');

    const existingMember = await this.prisma.db.companyMember.findUnique({
      where: { companyId_userId: { companyId, userId } },
    });
    if (existingMember)
      throw new ConflictException('User is already a member of this company');

    return this.prisma.db.companyMember.create({
      data: { companyId, userId, role },
    });
  }
}
