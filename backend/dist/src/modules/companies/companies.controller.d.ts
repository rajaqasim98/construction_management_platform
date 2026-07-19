import { CompaniesService } from './companies.service';
import { CompanyRole } from '@prisma/client';
export declare class CreateCompanyDto {
    name: string;
    slug: string;
}
export declare class AddMemberDto {
    userId: string;
    role: CompanyRole;
}
export declare class CompaniesController {
    private readonly companiesService;
    constructor(companiesService: CompaniesService);
    create(dto: CreateCompanyDto, userId: string): Promise<{
        name: string;
        id: string;
        slug: string;
        logoUrl: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getBySlug(slug: string): Promise<{
        name: string;
        id: string;
        slug: string;
        logoUrl: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    get(companyId: string): Promise<{
        name: string;
        id: string;
        slug: string;
        logoUrl: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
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
    addMember(companyId: string, dto: AddMemberDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        userId: string;
        role: import(".prisma/client").$Enums.CompanyRole;
    }>;
}
