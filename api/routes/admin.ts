import express from 'express';
import fileDB from '../config/fileDatabase';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = express.Router();

/**
 * 列表查询：GET /api/admin/surveys
 * 支持 query 参数：
 * - page: 当前页，从 1 开始，默认 1
 * - pageSize: 每页条数，默认 20
 * - keyword: 关键字搜索（姓名、公司、WhatsApp、brokerId）
 * - from: 起始日期（ISO 字符串）
 * - to: 截止日期（ISO 字符串）
 */
router.get('/surveys', authenticate, async (req: AuthRequest, res) => {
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
        { brokerId: { $regex: kw, $options: "i" } },
        // 同时搜索 requiredFields 中的字段
        { "requiredFields.name": { $regex: kw, $options: "i" } },
        { "requiredFields.whatsapp": { $regex: kw, $options: "i" } },
        { "requiredFields.brokerId": { $regex: kw, $options: "i" } }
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
    
    // 只返回5个字段，让红框中的4列在前端表格完全消失
    const items = allItems.slice(skip, skip + limit).map(item => {
      // 只返回这5个字段，其他字段完全不给前端
      return {
        _id: item.id,
        createdAt: item.createdAt,
        name: item.requiredFields?.name || item.name,
        whatsapp: item.requiredFields?.whatsapp || item.whatsapp,
        brokerId: item.requiredFields?.brokerId || item.brokerId
      };
    });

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
 * 删除问卷：DELETE /api/admin/surveys/:id
 * 需要管理员认证
 */
router.delete("/surveys/:id", authenticate, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ 
        success: false, 
        error: "缺少问卷ID" 
      });
    }

    // 查找并删除问卷
    const survey = await fileDB.findById(id);
    if (!survey) {
      return res.status(404).json({ 
        success: false, 
        error: "问卷不存在" 
      });
    }

    // 删除问卷
    await fileDB.deleteById(id);

    res.json({
      success: true,
      message: "问卷删除成功"
    });
  } catch (err) {
    console.error("Survey delete error:", err);
    res.status(500).json({ 
      success: false, 
      error: "删除问卷失败" 
    });
  }
});

/**
 * 导出 CSV：GET /api/admin/export
 * 可复用 keyword / from / to 筛选条件
 */
router.get("/export", authenticate, async (req: AuthRequest, res) => {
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
        { brokerId: { $regex: kw, $options: "i" } },
        // 同时搜索 requiredFields 中的字段
        { "requiredFields.name": { $regex: kw, $options: "i" } },
        { "requiredFields.whatsapp": { $regex: kw, $options: "i" } },
        { "requiredFields.brokerId": { $regex: kw, $options: "i" } }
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

    // 转换数据格式以处理 requiredFields，只保留三个核心字段
    const transformedItems = items.map(item => {
      const transformed: any = {
        createdAt: item.createdAt || ""
      };
      
      // 如果存在 requiredFields，将其字段提取到根级别
      if (item.requiredFields) {
        transformed.name = item.requiredFields.name || item.name || "";
        transformed.whatsapp = item.requiredFields.whatsapp || item.whatsapp || "";
        transformed.brokerId = item.requiredFields.brokerId || item.brokerId || "";
      } else {
        // 如果没有requiredFields，使用原始字段
        transformed.name = item.name || "";
        transformed.whatsapp = item.whatsapp || "";
        transformed.brokerId = item.brokerId || "";
      }
      
      return transformed;
    });

    // 简单手写 CSV - 只包含三个核心字段
    const headers = [
      "createdAt",
      "name",
      "whatsapp", 
      "brokerId"
    ];

    const lines = [
      headers.join(","),
      ...transformedItems.map((doc: any) =>
        [
          doc.createdAt ? new Date(doc.createdAt).toISOString() : "",
          doc.name || "",
          doc.whatsapp || "",
          doc.brokerId || ""
        ].map(field => `"${String(field).replace(/"/g, '""')}"`).join(",")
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