/**
 * This is a user authentication API route demo.
 * Handle user registration, login, token management, etc.
 */
import { Router, type Request, type Response } from 'express'
import adminFileDB from '../config/adminFileDB.js'
import { generateToken } from '../middleware/auth.js'
import bcrypt from 'bcryptjs'
import Joi from 'joi'

const router = Router()

// 管理员注册schema
const registerSchema = Joi.object({
  username: Joi.string().min(3).max(20).required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'superadmin').optional()
})

// 管理员登录schema
const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
})

/**
 * 管理员注册
 * POST /api/auth/register
 */
router.post('/register', async (req: Request, res: Response): Promise<void> => {
  try {
    const { error, value } = registerSchema.validate(req.body)
    if (error) {
      res.status(400).json({
        success: false,
        error: error.details[0].message
      })
      return
    }

    const { username, password, role = 'admin' } = value

    // 检查管理员是否已存在
    const existingAdmin = await adminFileDB.findByUsername(username)
    if (existingAdmin) {
      res.status(400).json({
        success: false,
        error: '管理员已存在'
      })
      return
    }

    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 10)

    // 创建新管理员
    const admin = await adminFileDB.create({
      username,
      password: hashedPassword,
      role,
      isActive: true
    })

    res.json({
      success: true,
      message: '管理员注册成功',
      data: {
        id: admin.id,
        username: admin.username,
        role: admin.role
      }
    })
  } catch (error) {
    console.error('管理员注册错误:', error)
    res.status(500).json({
      success: false,
      error: '服务器错误，请稍后重试'
    })
  }
})

/**
 * 管理员登录
 * POST /api/auth/login
 */
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { error, value } = loginSchema.validate(req.body)
    if (error) {
      res.status(400).json({
        success: false,
        error: error.details[0].message
      })
      return
    }

    const { username, password } = value

    // 验证管理员凭据
    const admin = await adminFileDB.validatePassword(username, password)
    if (!admin) {
      res.status(401).json({
        success: false,
        error: '用户名或密码错误'
      })
      return
    }

    // 检查账户是否激活
    if (!admin.isActive) {
      res.status(401).json({
        success: false,
        error: '账户已被禁用，请联系超级管理员'
      })
      return
    }

    // 更新最后登录时间
    await adminFileDB.update(admin.id, { updatedAt: new Date() })

    // 生成JWT令牌
    const token = generateToken(admin.id)

    res.json({
      success: true,
      message: '登录成功',
      data: {
        token,
        admin: {
          id: admin.id,
          username: admin.username,
          role: admin.role
        }
      }
    })
  } catch (error) {
    console.error('管理员登录错误:', error)
    res.status(500).json({
      success: false,
      error: '服务器错误，请稍后重试'
    })
  }
})

/**
 * 获取当前管理员信息
 * GET /api/auth/me
 */
router.get('/me', async (req: Request, res: Response): Promise<void> => {
  try {
    // 这个路由需要通过认证中间件保护
    const adminId = (req as any).admin?.id
    if (!adminId) {
      res.status(401).json({
        success: false,
        error: '未授权访问'
      })
      return
    }

    const admin = await adminFileDB.findById(adminId)
    if (!admin) {
      res.status(404).json({
        success: false,
        error: '管理员不存在'
      })
      return
    }

    // 排除密码字段
    const { password, ...adminData } = admin

    res.json({
      success: true,
      data: {
        admin: adminData
      }
    })
  } catch (error) {
    console.error('获取管理员信息错误:', error)
    res.status(500).json({
      success: false,
      error: '服务器错误，请稍后重试'
    })
  }
})

export default router
