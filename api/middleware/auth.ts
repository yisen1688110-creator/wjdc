import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import adminFileDB from '../config/adminFileDB.js';

export interface AuthRequest extends Request {
  admin?: any;
}

// JWT认证中间件
export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        error: '访问令牌缺失' 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-jwt-secret-key') as any;
    const admin = await adminFileDB.findById(decoded.id);
    
    if (!admin || !admin.isActive) {
      return res.status(401).json({ 
        success: false, 
        error: '管理员账户无效或已被禁用' 
      });
    }

    req.admin = admin;
    next();
  } catch (error) {
    res.status(401).json({ 
      success: false, 
      error: '无效的访问令牌' 
    });
  }
};

// 生成JWT令牌
export const generateToken = (adminId: string): string => {
  return jwt.sign({ id: adminId }, process.env.JWT_SECRET || 'your-jwt-secret-key', {
    expiresIn: '24h'
  });
};