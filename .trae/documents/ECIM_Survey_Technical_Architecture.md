## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[Node.js后端服务]
  C --> D[MongoDB数据库]
  C --> E[数据验证服务]

  subgraph "前端层"
    B
  end

  subgraph "后端层"
    C
    E
  end

  subgraph "数据层"
    D
  end
```

## 2. 技术描述

- **前端**：React@18 + TypeScript@5 + Tailwind CSS@3 + Vite
- **后端**：Node.js@20 + Express@4 + TypeScript@5
- **数据库**：MongoDB@6 + Mongoose
- **验证库**：Joi@17（后端验证）
- **工具库**：Axios（HTTP请求）、React Hook Form（表单管理）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 问卷填写页面，显示KYC表单 |
| /success | 提交成功页面，显示确认信息 |
| /admin | 管理后台登录页面 |
| /admin/dashboard | 数据管理后台，查看和导出数据 |
| /api/survey | POST接口，提交问卷数据 |
| /api/admin/login | POST接口，管理员登录 |
| /api/admin/surveys | GET接口，获取问卷数据列表 |
| /api/admin/export | GET接口，导出数据报表 |

## 4. API定义

### 4.1 核心API接口

**提交问卷数据**
```
POST /api/survey
```

请求参数：
| 参数名称 | 参数类型 | 是否必填 | 描述 |
|----------|----------|----------|------|
| whatsapp | string | 是 | WhatsApp号码（格式：+国家代码号码） |
| name | string | 是 | 客户姓名（2-50个字符） |
| brokerId | string | 是 | 经纪人ID（6-20位字母数字） |
| email | string | 否 | 邮箱地址（如填写需符合邮箱格式） |
| phone | string | 否 | 电话号码 |
| notes | string | 否 | 备注信息（最多500字符） |

响应参数：
| 参数名称 | 参数类型 | 描述 |
|----------|----------|------|
| success | boolean | 提交状态 |
| message | string | 响应消息 |
| data | object | 提交的数据对象 |

请求示例：
```json
{
  "whatsapp": "+8613800138000",
  "name": "张三",
  "brokerId": "BR123456",
  "email": "zhangsan@example.com",
  "phone": "13800138000",
  "notes": "高净值客户推荐"
}
```

**获取问卷数据列表**
```
GET /api/admin/surveys
```

查询参数：
| 参数名称 | 参数类型 | 描述 |
|----------|----------|------|
| page | number | 页码（默认1） |
| limit | number | 每页条数（默认20） |
| startDate | string | 开始日期（YYYY-MM-DD） |
| endDate | string | 结束日期（YYYY-MM-DD） |
| search | string | 搜索关键词（姓名、WhatsApp等） |

## 5. 服务器架构图

```mermaid
graph TD
  A[客户端/前端] --> B[控制器层]
  B --> C[服务层]
  C --> D[数据访问层]
  D --> E[(MongoDB)]

  subgraph "服务器"
    B
    C
    D
  end
```

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
  SURVEY {
    string _id PK
    string whatsapp UK
    string name
    string brokerId
    string email
    string phone
    string notes
    date submittedAt
    date createdAt
    date updatedAt
  }

  ADMIN {
    string _id PK
    string username UK
    string passwordHash
    string role
    date lastLogin
    date createdAt
  }
```

### 6.2 数据定义语言

**问卷数据表 (surveys)**
```javascript
// Mongoose Schema定义
const surveySchema = new mongoose.Schema({
  whatsapp: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    match: [/^\+?[1-9]\d{1,14}$/, '请输入有效的WhatsApp号码']
  },
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50
  },
  brokerId: {
    type: String,
    required: true,
    trim: true,
    match: [/^[A-Za-z0-9]{6,20}$/, '经纪人ID格式不正确']
  },
  email: {
    type: String,
    required: false,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, '请输入有效的邮箱地址']
  },
  phone: {
    type: String,
    required: false,
    trim: true
  },
  notes: {
    type: String,
    required: false,
    maxlength: 500
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// 索引创建
surveySchema.index({ submittedAt: -1 });
surveySchema.index({ name: 1 });
surveySchema.index({ whatsapp: 1 });
```

**管理员表 (admins)**
```javascript
// Mongoose Schema定义
const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'superadmin'],
    default: 'admin'
  },
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true
});
```

## 7. 验证规则

### 7.1 前端验证规则
- WhatsApp：必须以+开头，后跟国家代码和号码，总长度不超过15位
- 姓名：2-50个字符，支持中英文
- 经纪人ID：6-20位字母数字组合
- 邮箱：标准邮箱格式验证
- 备注：最多500字符

### 7.2 后端验证规则
使用Joi库进行严格验证，规则与前端一致，增加防SQL注入和XSS攻击防护。

## 8. 安全设计

- **数据加密**：敏感数据存储使用加密算法
- **访问控制**：管理后台需要身份验证
- **输入验证**：严格的输入验证和 sanitization
- **错误处理**：统一的错误响应格式，不暴露系统内部信息
- **CORS配置**：只允许特定域名访问API