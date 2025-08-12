import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';

export const checkRole = (roles: string[] | string) => {
    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Chưa xác thực' });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Không có quyền truy cập' });
        }

        next();
    };
};