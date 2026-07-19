import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Param,
  NotFoundException,
} from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CompanyGuard } from '../../common/guards/company.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CompanyRole } from '@prisma/client';
import { IsString, IsNotEmpty, IsEnum } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  slug!: string;
}

export class AddMemberDto {
  @IsString()
  @IsNotEmpty()
  userId!: string;

  @IsEnum(CompanyRole)
  role!: CompanyRole;
}

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(
    @Body() dto: CreateCompanyDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.companiesService.create(dto.name, dto.slug, userId);
  }

  @Get('slug/:slug')
  async getBySlug(@Param('slug') slug: string) {
    const company = await this.companiesService.findBySlug(slug);
    if (!company) {
      throw new NotFoundException('Company workspace not found');
    }
    return company;
  }

  @UseGuards(AuthGuard, CompanyGuard)
  @Get(':companyId')
  async get(@Param('companyId') companyId: string) {
    return this.companiesService.findById(companyId);
  }

  @UseGuards(AuthGuard, CompanyGuard, RolesGuard)
  @Roles(CompanyRole.ADMIN, CompanyRole.MANAGER, CompanyRole.MEMBER)
  @Get(':companyId/members')
  async getMembers(@Param('companyId') companyId: string) {
    return this.companiesService.getMembers(companyId);
  }

  @UseGuards(AuthGuard, CompanyGuard, RolesGuard)
  @Roles(CompanyRole.ADMIN)
  @Post(':companyId/members')
  async addMember(
    @Param('companyId') companyId: string,
    @Body() dto: AddMemberDto,
  ) {
    return this.companiesService.addMember(companyId, dto.userId, dto.role);
  }
}
