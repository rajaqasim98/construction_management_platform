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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompaniesController = exports.AddMemberDto = exports.CreateCompanyDto = void 0;
const common_1 = require("@nestjs/common");
const companies_service_1 = require("./companies.service");
const auth_guard_1 = require("../../common/guards/auth.guard");
const company_guard_1 = require("../../common/guards/company.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const client_1 = require("@prisma/client");
const class_validator_1 = require("class-validator");
class CreateCompanyDto {
    name;
    slug;
}
exports.CreateCompanyDto = CreateCompanyDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateCompanyDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateCompanyDto.prototype, "slug", void 0);
class AddMemberDto {
    userId;
    role;
}
exports.AddMemberDto = AddMemberDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], AddMemberDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(client_1.CompanyRole),
    __metadata("design:type", String)
], AddMemberDto.prototype, "role", void 0);
let CompaniesController = class CompaniesController {
    companiesService;
    constructor(companiesService) {
        this.companiesService = companiesService;
    }
    async create(dto, userId) {
        return this.companiesService.create(dto.name, dto.slug, userId);
    }
    async getBySlug(slug) {
        const company = await this.companiesService.findBySlug(slug);
        if (!company) {
            throw new common_1.NotFoundException('Company workspace not found');
        }
        return company;
    }
    async get(companyId) {
        return this.companiesService.findById(companyId);
    }
    async getMembers(companyId) {
        return this.companiesService.getMembers(companyId);
    }
    async addMember(companyId, dto) {
        return this.companiesService.addMember(companyId, dto.userId, dto.role);
    }
};
exports.CompaniesController = CompaniesController;
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateCompanyDto, String]),
    __metadata("design:returntype", Promise)
], CompaniesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('slug/:slug'),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CompaniesController.prototype, "getBySlug", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, company_guard_1.CompanyGuard),
    (0, common_1.Get)(':companyId'),
    __param(0, (0, common_1.Param)('companyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CompaniesController.prototype, "get", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, company_guard_1.CompanyGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.CompanyRole.ADMIN, client_1.CompanyRole.MANAGER, client_1.CompanyRole.MEMBER),
    (0, common_1.Get)(':companyId/members'),
    __param(0, (0, common_1.Param)('companyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CompaniesController.prototype, "getMembers", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, company_guard_1.CompanyGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.CompanyRole.ADMIN),
    (0, common_1.Post)(':companyId/members'),
    __param(0, (0, common_1.Param)('companyId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, AddMemberDto]),
    __metadata("design:returntype", Promise)
], CompaniesController.prototype, "addMember", null);
exports.CompaniesController = CompaniesController = __decorate([
    (0, common_1.Controller)('companies'),
    __metadata("design:paramtypes", [companies_service_1.CompaniesService])
], CompaniesController);
//# sourceMappingURL=companies.controller.js.map