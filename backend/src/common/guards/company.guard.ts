import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { Request } from 'express';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class CompanyGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user;
    const companyId = request.companyId;

    if (!user) {
      throw new ForbiddenException(
        'User context is missing. Make sure AuthGuard is applied.',
      );
    }

    if (!companyId) {
      throw new BadRequestException(
        'Company context (X-Company-ID header) is required for this route.',
      );
    }

    const member = await this.prisma.db.companyMember.findUnique({
      where: {
        companyId_userId: {
          companyId,
          userId: user['id'] as string,
        },
      },
    });

    if (!member) {
      throw new ForbiddenException(
        'You do not belong to this company workspace.',
      );
    }

    request.memberRole = member.role;
    return true;
  }
}
