import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

// Extend the Express Request interface with our custom fields
declare module 'express' {
  interface Request {
    companyId?: string;
    memberRole?: string;
    user?: Record<string, unknown>;
  }
}

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const companyId =
      (req.headers['x-company-id'] as string) ||
      (req.headers['x-tenant-id'] as string);
    if (companyId) {
      req.companyId = companyId;
    }
    next();
  }
}
