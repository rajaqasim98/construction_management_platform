import { PrismaService } from '../../database/prisma.service';
import type { Company, CompanyMember } from '@prisma/client';
import { CompanyRole } from '@prisma/client';
export declare class CompaniesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<Company | null>;
    findBySlug(slug: string): Promise<Company | null>;
    create(name: string, slug: string, ownerUserId: string): Promise<Company>;
    getMembers(companyId: string): Promise<({
        user: {
            id: string;
            isActive: boolean;
            email: string;
            firstName: string;
            lastName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        userId: string;
        role: import(".prisma/client").$Enums.CompanyRole;
    })[]>;
    addMember(companyId: string, userId: string, role: CompanyRole): Promise<CompanyMember>;
}
