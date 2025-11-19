import express from 'express';
import Joi from 'joi';
import fileDB from '../config/fileDatabase';

const router = express.Router();

// 表单验证schema
const surveySchema = Joi.object({
  whatsapp: Joi.string()
    .pattern(/^\+?[1-9]\d{7,14}$/)
    .required()
    .messages({
      'string.pattern.base': '请输入有效的WhatsApp号码（8-15位数字，可包含国家区号）',
      'any.required': '请输入WhatsApp号码'
    }),
  name: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.min': '姓名至少需要2个字符',
      'string.max': '姓名不能超过50个字符',
      'any.required': '请输入姓名'
    }),
  brokerId: Joi.string()
    .pattern(/^[A-Za-z0-9]{6,20}$/)
    .required()
    .messages({
      'string.pattern.base': '经纪人ID必须是6-20位的字母或数字',
      'any.required': '请输入经纪人ID'
    }),
  company: Joi.string().max(100).optional(),
  aum: Joi.string().valid('<5M', '5-20M', '20-100M', '100M+', '').optional(),
  role: Joi.string().valid('资管', '做市', '券商', '量化团队', '个人', '家族办公室', '').optional(),
  needs: Joi.array().items(Joi.string()).optional(),
  timeline: Joi.string().valid('1-2周', '3-4周', '1个月以上', '').optional(),
  source: Joi.string().valid('Google', 'Referral', 'WhatsApp', '联合路演', '').optional()
});

// 提交问卷
router.post('/survey', async (req, res) => {
  try {
    // 添加调试日志 - 打印前端发送的数据
    console.log("收到前端的数据：", req.body);
    
    // 验证输入数据
    const { error, value } = surveySchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });
    }

    // 检查WhatsApp是否已存在（使用文件数据库）
    const existingSurvey = await fileDB.findOne({ whatsapp: value.whatsapp });
    if (existingSurvey) {
      return res.status(400).json({
        success: false,
        message: '该WhatsApp号码已经提交过问卷'
      });
    }

    // 创建新问卷
    const survey = await fileDB.create(value);

    res.json({
      success: true,
      message: '问卷提交成功',
      data: {
        id: survey.id,
        whatsapp: survey.whatsapp,
        name: survey.name
      }
    });

  } catch (error) {
    console.error('问卷提交错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

/**
 * 列表查询：GET /api/survey
 * 支持 query 参数：
 * - page: 当前页，从 1 开始，默认 1
 * - pageSize: 每页条数，默认 20
 * - keyword: 关键字搜索（姓名、公司、WhatsApp、brokerId）
 * - from: 起始日期（ISO 字符串）
 * - to: 截止日期（ISO 字符串）
 */
router.get('/', async (req, res) => {
  try {
    const { 
      page = "1", 
      pageSize = "20", 
      keyword = "", 
      from, 
      to 
    } = req.query as { 
      page?: string; 
      pageSize?: string; 
      keyword?: string; 
      from?: string; 
      to?: string; 
    };

    const pageNum = Math.max(parseInt(page || "1", 10), 1);
    const limit = Math.min(Math.max(parseInt(pageSize || "20", 10), 1), 200);
    const skip = (pageNum - 1) * limit;

    const filter: any = {};

    if (keyword && keyword.trim()) {
      const kw = keyword.trim();
      filter.$or = [
        { name: { $regex: kw, $options: "i" } },
        { company: { $regex: kw, $options: "i" } },
        { whatsapp: { $regex: kw, $options: "i" } },
        { brokerId: { $regex: kw, $options: "i" } }
      ];
    }

    if (from || to) {
      filter.createdAt = {};
      if (from) {
        filter.createdAt.$gte = new Date(from);
      }
      if (to) {
        // to 设到当天 23:59:59
        const end = new Date(to);
        end.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = end;
      }
    }

    // 使用文件数据库查询
    const allItems = await fileDB.find(filter);
    const total = allItems.length;
    
    // 手动分页
    const items = allItems.slice(skip, skip + limit);

    res.json({
      items,
      total,
      page: pageNum,
      pageSize: limit
    });
  } catch (err) {
    console.error("Survey list error:", err);
    res.status(500).json({ error: "获取问卷列表失败" });
  }
});

/**
 * 导出 CSV：GET /api/survey/export
 * 可复用 keyword / from / to 筛选条件
 */
router.get("/export", async (req, res) => {
  try {
    const { keyword = "", from, to } = req.query as {
      keyword?: string;
      from?: string;
      to?: string;
    };

    const filter: any = {};

    if (keyword && keyword.trim()) {
      const kw = keyword.trim();
      filter.$or = [
        { name: { $regex: kw, $options: "i" } },
        { company: { $regex: kw, $options: "i" } },
        { whatsapp: { $regex: kw, $options: "i" } },
        { brokerId: { $regex: kw, $options: "i" } }
      ];
    }

    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) {
        const end = new Date(to);
        end.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = end;
      }
    }

    // 使用文件数据库查询
    const items = await fileDB.find(filter);

    // 简单手写 CSV（字段可按需调整）
    const headers = [
      "createdAt",
      "name",
      "whatsapp",
      "brokerId",
      "company",
      "role",
      "aum",
      "needs",
      "timeline",
      "source",
      "note"
    ];

    const lines = [
      headers.join(","),
      ...items.map((doc: any) =>
        [
          doc.createdAt ? new Date(doc.createdAt).toISOString() : "",
          doc.name || "",
          doc.whatsapp || "",
          doc.brokerId || "",
          doc.company || "",
          doc.role || "",
          doc.aum || "",
          (doc.needs || []).join("|"),
          doc.timeline || "",
          doc.source || "",
          (doc.note || "").replace(/\r?\n/g, " ") // 去掉换行防止破坏 CSV
        ]
          .map((v) => {
            const str = String(v ?? "");
            // 简单转义双引号、逗号
            if (str.includes(",") || str.includes('"')) {
              return `"${str.replace(/"/g, '""')}"`;
            }
            return str;
          })
          .join(",")
      )
    ];

    const csv = lines.join("\n");

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="ecim_survey_${Date.now()}.csv"`
    );
    res.send(csv);
  } catch (err) {
    console.error("Survey export error:", err);
    res.status(500).json({ error: "导出失败" });
  }
});

export default router;