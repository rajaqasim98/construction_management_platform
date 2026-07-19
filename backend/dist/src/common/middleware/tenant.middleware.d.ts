import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
declare module 'express' {
    interface Request {
        companyId?: string;
        memberRole?: string;
        user?: Record<string, unknown>;
    }
}
export declare class TenantMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction): void;
}
