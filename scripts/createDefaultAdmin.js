import adminFileDB from '../api/config/adminFileDB.ts';
import bcrypt from 'bcryptjs';

async function createDefaultAdmin() {
  try {
    // 检查是否已存在管理员
    const existingAdmin = await adminFileDB.findByUsername('admin');
    
    if (existingAdmin) {
      console.log('管理员账户已存在，跳过创建。');
      return;
    }

    // 创建默认管理员账户
    const hashedPassword = await bcrypt.hash('123456', 10);
    
    const defaultAdmin = await adminFileDB.create({
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
      isActive: true
    });

    console.log('默认管理员账户创建成功！');
    console.log('用户名: admin');
    console.log('密码: 123456');
    console.log('请登录后及时修改密码。');
    
  } catch (error) {
    console.error('创建默认管理员失败:', error);
  }
}

// 如果直接运行此脚本
if (import.meta.url === `file://${process.argv[1]}`) {
  createDefaultAdmin().then(() => {
    console.log('脚本执行完成');
    process.exit(0);
  }).catch((error) => {
    console.error('脚本执行失败:', error);
    process.exit(1);
  });
}

export default createDefaultAdmin;