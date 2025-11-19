import fs from 'fs/promises';
import path from 'path';

interface SurveyData {
  id?: string;
  whatsapp: string;
  name: string;
  brokerId: string;
  company?: string;
  aum?: string;
  role?: string;
  needs?: string[];
  timeline?: string;
  source?: string;
  createdAt?: Date;
}

class FileDatabase {
  private dataPath: string;
  private surveys: SurveyData[] = [];

  constructor() {
    this.dataPath = path.join(process.cwd(), 'data', 'surveys.json');
    this.init();
  }

  private async init() {
    try {
      await fs.mkdir(path.dirname(this.dataPath), { recursive: true });
      try {
        const data = await fs.readFile(this.dataPath, 'utf-8');
        this.surveys = JSON.parse(data);
      } catch (error) {
        // 文件不存在，初始化为空数组
        this.surveys = [];
        await this.save();
      }
    } catch (error) {
      console.error('初始化数据库失败:', error);
      this.surveys = [];
    }
  }

  private async save() {
    try {
      await fs.writeFile(this.dataPath, JSON.stringify(this.surveys, null, 2));
    } catch (error) {
      console.error('保存数据失败:', error);
    }
  }

  async create(data: Omit<SurveyData, 'id' | 'createdAt'>): Promise<SurveyData> {
    const newSurvey: SurveyData = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date()
    };

    this.surveys.push(newSurvey);
    await this.save();
    return newSurvey;
  }

  async findOne(query: Partial<SurveyData>): Promise<SurveyData | null> {
    return this.surveys.find(survey => {
      return Object.keys(query).every(key => {
        const surveyKey = key as keyof SurveyData;
        const queryKey = key as keyof SurveyData;
        
        // 处理MongoDB风格的查询
        if (typeof query[queryKey] === 'object' && query[queryKey] !== null) {
          const queryObj = query[queryKey] as any;
          
          // 处理 $regex 查询
          if (queryObj.$regex) {
            const regex = new RegExp(queryObj.$regex, queryObj.$options || '');
            return regex.test(String(survey[surveyKey] || ''));
          }
          
          // 处理 $gte, $lte 日期范围查询
          if (queryObj.$gte || queryObj.$lte) {
            const surveyDate = new Date(survey[surveyKey] as any);
            if (queryObj.$gte && surveyDate < new Date(queryObj.$gte)) return false;
            if (queryObj.$lte && surveyDate > new Date(queryObj.$lte)) return false;
            return true;
          }
        }
        
        return survey[surveyKey] === query[queryKey];
      });
    }) || null;
  }

  async find(filter?: any): Promise<SurveyData[]> {
    let results = [...this.surveys];
    
    if (filter) {
      results = results.filter(survey => {
        return this.matchFilter(survey, filter);
      });
    }
    
    return results.sort((a, b) => {
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  private matchFilter(survey: SurveyData, filter: any): boolean {
    // 处理 $or 查询
    if (filter.$or && Array.isArray(filter.$or)) {
      return filter.$or.some((orCondition: any) => this.matchFilter(survey, orCondition));
    }
    
    // 处理普通字段查询
    for (const [key, condition] of Object.entries(filter)) {
      if (key === 'createdAt' && typeof condition === 'object') {
        // 处理日期范围查询
        const surveyDate = new Date(survey.createdAt || 0);
        const dateCondition = condition as any;
        
        if (dateCondition.$gte && surveyDate < new Date(dateCondition.$gte)) return false;
        if (dateCondition.$lte && surveyDate > new Date(dateCondition.$lte)) return false;
      } else if (typeof condition === 'object' && condition !== null && '$regex' in condition) {
        // 处理正则表达式查询
        const regexCondition = condition as any;
        const regex = new RegExp(regexCondition.$regex, regexCondition.$options || '');
        
        // 支持嵌套字段查询（如 requiredFields.name）
        const value = key.includes('.') ? this.getNestedValue(survey, key) : survey[key as keyof SurveyData];
        if (!regex.test(String(value || ''))) return false;
      } else {
        // 处理精确匹配
        const value = key.includes('.') ? this.getNestedValue(survey, key) : survey[key as keyof SurveyData];
        if (value !== condition) return false;
      }
    }
    
    return true;
  }

  async count(filter?: any): Promise<number> {
    if (!filter) {
      return this.surveys.length;
    }
    
    return this.surveys.filter(survey => this.matchFilter(survey, filter)).length;
  }

  async findById(id: string): Promise<SurveyData | null> {
    return this.surveys.find(survey => survey.id === id) || null;
  }

  async deleteById(id: string): Promise<boolean> {
    const initialLength = this.surveys.length;
    this.surveys = this.surveys.filter(survey => survey.id !== id);
    
    if (this.surveys.length < initialLength) {
      await this.save();
      return true;
    }
    
    return false;
  }
}

export default new FileDatabase();