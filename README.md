# ECIM S.A. 合作意向问卷系统

## 🏢 项目简介

为 ECIM S.A. 打造的机构客户合作意向问卷系统（KYC Lite），面向券商、资管、做市团队与家族办公室，提供多资产执行与 API 接入服务。

## 🚀 快速开始

### 环境要求
- Node.js 18+
- MongoDB 6.0+
- npm 或 pnpm

### 安装依赖
```bash
npm install
```

### 环境变量配置
创建 `.env` 文件并配置：
```env
# MongoDB连接字符串
MONGODB_URI=mongodb://localhost:27017/ecim-survey

# 服务器端口
PORT=3001

# JWT密钥（用于管理员认证）
JWT_SECRET=your-jwt-secret-key-here
```

### 启动开发服务器
```bash
# 同时启动前后端
npm run dev

# 单独启动前端
npm run client:dev

# 单独启动后端
npm run server:dev
```

## 📋 功能特性

### 前端页面
- **问卷页面**: `/survey` - 深色金融科技风格设计
- **表单验证**: 实时验证必填项和格式
- **响应式设计**: 适配移动端和桌面端
- **品牌展示**: ECIM S.A. 专业品牌形象

### 后端API
- **提交问卷**: `POST /api/ecim-survey`
- **获取问卷列表**: `GET /api/ecim-survey`

### 表单字段
**必填项**:
- WhatsApp 号码（支持国际区号）
- 姓名
- 经纪人 ID

**可选项**:
- 公司/机构名称
- 角色类型（资管/券商/做市/量化团队/家族办公室/合格个人/其他）
- AUM规模（<5M / 5–20M / 20–100M / 100M+）
- 主要需求（多选：股票/ETF/期权/期货/外汇/数字资产/API/FIX/量化工具）
- 预计接入时间（1–2周 / 3–5周 / 1个月以上）
- 信息来源
- 备注

## 🎨 设计特色

### 视觉风格
- **主色调**: 深蓝渐变背景（#0F172A）
- **点缀色**: 琥珀金（#F59E0B）
- **字体**: 现代无衬线字体，层次清晰
- **布局**: 卡片式设计，圆角边框，轻微阴影

### 用户体验
- 填写耗时约30秒
- 实时表单验证
- 清晰的错误提示
- 成功提交确认

## 🔧 技术栈

### 前端
- React 18 + TypeScript
- Tailwind CSS
- React Router
- Vite

### 后端
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- Joi 验证

## 📊 数据导出

系统支持通过API导出问卷数据：

```bash
# 获取所有问卷数据
curl http://localhost:3001/api/ecim-survey

# 分页获取（可选参数：page, limit）
curl "http://localhost:3001/api/ecim-survey?page=1&limit=100"
```

## 🛡️ 合规与安全

- 对齐 CNBV 监管框架
- 遵循数据保护法
- 零信任加密架构
- 最小权限访问控制
- WhatsApp号码仅内部使用

## 🌟 品牌信息

**ECIM S.A.** - 面向机构与高净值客户的金融科技公司

整合低时延连接、合规风控与多资产交易，帮助券商、资管、做市团队与家族办公室高效执行大宗交易和基金管理。

在墨西哥人文传统中，我们强调互信与繁荣，传承 TradeStation 的全球能力，同时对齐 CNBV 法规，实现本土化优化。

## 📞 联系我们

- **注册地**: 墨西哥城 / 联邦区
- **合规框架**: CNBV 与 BMV/BIVA
- **安全标准**: 零信任加密与最小权限访问控制

---

© 2024 ECIM S.A. 版权所有
