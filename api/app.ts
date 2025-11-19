/**
 * This is a API server
 */

import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express'
import cors from 'cors'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import authRoutes from './routes/auth.js'
import surveyRoutes from './routes/survey.js'
import ecimSurveyRoutes from './routes/ecimSurvey.js'
import adminRoutes from './routes/admin.js'

// for esm mode
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// load env
dotenv.config()

const app: express.Application = express()

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

/**
 * API Routes
 */
app.use('/api/auth', authRoutes)
app.use('/api', surveyRoutes)
app.use('/api/ecim-survey', ecimSurveyRoutes)
app.use('/api/admin', adminRoutes)

/**
 * health
 */
app.use(
  '/api/health',
  (req: Request, res: Response, next: NextFunction): void => {
    res.status(200).json({
      success: true,
      message: 'ok',
    })
  },
)

/**
 * error handler middleware
 */
app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({
    success: false,
    error: 'Server internal error',
  })
})

/**
 * 静态文件服务 - 前端构建文件
 */
app.use(express.static(path.join(__dirname, '../dist')))

/**
 * 前端路由处理 - 所有非API请求都返回index.html
 */
app.get('*', (req: Request, res: Response) => {
  // 如果是API请求，跳过
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({
      success: false,
      error: 'API not found',
    })
  }
  // 否则返回前端index.html
  res.sendFile(path.join(__dirname, '../dist/index.html'))
})

export default app
