/**
 * local server entry file, for local development
 */
import app from './app.js';
import dotenv from 'dotenv';

// 加载环境变量
dotenv.config();

console.log('🚀 ECIM S.A. 问卷系统启动 - 使用文件数据库');

/**
 * start server with port
 */
const PORT = process.env.PORT || 8000;

const server = app.listen(PORT, () => {
  console.log(`Server ready on port ${PORT}`);
});

/**
 * close server
 */
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

export default app;