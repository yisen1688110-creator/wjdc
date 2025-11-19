import fs from 'fs/promises';
import path from 'path';
import bcrypt from 'bcryptjs';

interface AdminUser {
  id: string;
  username: string;
  password: string; // 已加密的密码
  role: 'admin' | 'superadmin';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ADMIN_FILE = path.join(process.cwd(), 'data', 'admins.json');

class AdminFileDB {
  private async ensureFile(): Promise<void> {
    try {
      await fs.access(ADMIN_FILE);
    } catch {
      await fs.mkdir(path.dirname(ADMIN_FILE), { recursive: true });
      await fs.writeFile(ADMIN_FILE, JSON.stringify([]));
    }
  }

  private async readAdmins(): Promise<AdminUser[]> {
    await this.ensureFile();
    const data = await fs.readFile(ADMIN_FILE, 'utf-8');
    return JSON.parse(data);
  }

  private async writeAdmins(admins: AdminUser[]): Promise<void> {
    await this.ensureFile();
    await fs.writeFile(ADMIN_FILE, JSON.stringify(admins, null, 2));
  }

  // 创建管理员
  async create(adminData: Omit<AdminUser, 'id' | 'createdAt' | 'updatedAt'>): Promise<AdminUser> {
    const admins = await this.readAdmins();
    
    // 检查用户名是否已存在
    if (admins.find(a => a.username === adminData.username)) {
      throw new Error('用户名已存在');
    }

    const newAdmin: AdminUser = {
      ...adminData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    admins.push(newAdmin);
    await this.writeAdmins(admins);
    
    return newAdmin;
  }

  // 根据用户名查找
  async findByUsername(username: string): Promise<AdminUser | null> {
    const admins = await this.readAdmins();
    return admins.find(a => a.username === username) || null;
  }

  // 根据ID查找
  async findById(id: string): Promise<AdminUser | null> {
    const admins = await this.readAdmins();
    return admins.find(a => a.id === id) || null;
  }

  // 验证密码
  async validatePassword(username: string, password: string): Promise<AdminUser | null> {
    const admin = await this.findByUsername(username);
    if (!admin) return null;
    
    const isValid = await bcrypt.compare(password, admin.password);
    return isValid ? admin : null;
  }

  // 更新管理员信息
  async update(id: string, updates: Partial<AdminUser>): Promise<AdminUser | null> {
    const admins = await this.readAdmins();
    const index = admins.findIndex(a => a.id === id);
    
    if (index === -1) return null;
    
    admins[index] = {
      ...admins[index],
      ...updates,
      id: admins[index].id, // 不允许修改ID
      updatedAt: new Date()
    };
    
    await this.writeAdmins(admins);
    return admins[index];
  }

  // 获取所有管理员（排除密码字段）
  async getAll(): Promise<Omit<AdminUser, 'password'>[]> {
    const admins = await this.readAdmins();
    return admins.map(({ password, ...admin }) => admin);
  }
}

export default new AdminFileDB();