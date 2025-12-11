// 数据库连接测试脚本
const mysql = require('mysql2');

// 使用与后端相同的数据库配置
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '123456',
  database: 'db01'
});

// 连接数据库
connection.connect((err) => {
  if (err) {
    console.error('数据库连接失败:', err.message);
    return;
  }
  console.log('✅ 数据库连接成功！');

  // 执行一个简单的查询
  connection.query('SELECT COUNT(*) as userCount FROM users', (err, results) => {
    if (err) {
      console.error('查询失败:', err.message);
    } else {
      console.log(`📊 当前数据库中有 ${results[0].userCount} 个用户`);
    }

    // 关闭连接
    connection.end();
  });
});