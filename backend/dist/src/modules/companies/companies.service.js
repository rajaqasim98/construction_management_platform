"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompaniesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const client_1 = require("@prisma/client");
let CompaniesService = class CompaniesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id) {
        return this.prisma.db.company.findUnique({ where: { id } });
    }
    async findBySlug(slug) {
        return this.prisma.db.company.findUnique({ where: { slug } });
    }
    async create(name, slug, ownerUserId) {
        const existing = await this.findBySlug(slug);
        if (existing) {
            throw new common_1.ConflictException('A company with this URL slug already exists');
        }
        return this.prisma.db.$transaction(async (tx) => {
            const company = await tx.company.create({ data: { name, slug } });
            await tx.companyMember.create({
                data: {
                    companyId: company.id,
                    userId: ownerUserId,
                    role: client_1.CompanyRole.ADMIN,
                },
            });
            return company;
        });
    }
    async getMembers(companyId) {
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
    async addMember(companyId, userId, role) {
        const existingUser = await this.prisma.db.user.findUnique({
            where: { id: userId },
        });
        if (!existingUser)
            throw new common_1.NotFoundException('User not found');
        const existingMember = await this.prisma.db.companyMember.findUnique({
            where: { companyId_userId: { companyId, userId } },
        });
        if (existingMember)
            throw new common_1.ConflictException('User is already a member of this company');
        return this.prisma.db.companyMember.create({
            data: { companyId, userId, role },
        });
    }
};
exports.CompaniesService = CompaniesService;
exports.CompaniesService = CompaniesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CompaniesService);
//# sourceMappingURL=companies.service.js.map