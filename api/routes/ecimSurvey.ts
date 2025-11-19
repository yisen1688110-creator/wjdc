import { Router } from "express";
import fileDB from "../config/fileDatabase"; // 使用文件数据库

const router = Router();

router.post("/", async (req, res) => {
  try {
    // Handle both old format (direct fields) and new format (nested requiredFields)
    let whatsapp, name, brokerId;
    
    if (req.body.requiredFields) {
      // New format with nested requiredFields
      whatsapp = req.body.requiredFields.whatsapp;
      name = req.body.requiredFields.name;
      brokerId = req.body.requiredFields.brokerId;
    } else {
      // Old format with direct fields
      whatsapp = req.body.whatsapp;
      name = req.body.name;
      brokerId = req.body.brokerId;
    }

    if (!whatsapp || !name || !brokerId) {
      const missingFields = [];
      if (!whatsapp) missingFields.push("WhatsApp");
      if (!name) missingFields.push("姓名/Name");
      if (!brokerId) missingFields.push("经纪人ID/Broker ID");
      
      return res.status(400).json({ 
        error: `请填写所有必填字段: ${missingFields.join(", ")} / Please complete all required fields: ${missingFields.join(", ")}` 
      });
    }

    const phoneRegex = /^\+?\d{8,15}$/;
    if (!phoneRegex.test(String(whatsapp).trim())) {
      return res.status(400).json({ 
        error: "WhatsApp号码格式不正确，请输入8-15位数字 / WhatsApp number format incorrect, please enter 8-15 digits" 
      });
    }

    // 检查WhatsApp是否已存在
    const existingSurvey = await fileDB.findOne({ whatsapp });
    if (existingSurvey) {
      return res.status(400).json({ 
        error: "该WhatsApp号码已经提交过问卷 / This WhatsApp number has already submitted the survey" 
      });
    }

    // 使用文件数据库创建新问卷 - 保存完整数据
    const doc = await fileDB.create(req.body);
    
    // 控制台输出日志
    console.log(`[${new Date().toISOString()}] 新问卷提交成功 - ID: ${doc.id}, WhatsApp: ${whatsapp}, 姓名: ${name}`);
    
    return res.json({ success: true, id: doc.id });
  } catch (err) {
    console.error("Survey save error:", err);
    return res.status(500).json({ error: "服务器错误，请稍后重试" });
  }
});

// 获取问卷列表接口（便于后续数据导出）
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;

    const surveys = await fileDB.find();
    const total = surveys.length;

    // 简单的分页实现
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedSurveys = surveys.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: paginatedSurveys,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error("获取问卷列表错误:", error);
    res.status(500).json({ error: "服务器错误" });
  }
});

export default router;