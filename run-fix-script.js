const mysql = require('mysql2');
const fs = require('fs');

// 读取数据库配置
const properties = fs.readFileSync('StudentOnlineExam/src/main/resources/application.properties', 'utf8');
const config = {};
properties.split('\n').forEach(line => {
  line = line.trim();
  if (line && !line.startsWith('#')) {
    const [key, value] = line.split('=');
    config[key.trim()] = value.trim();
  }
});

// 创建数据库连接
const connection = mysql.createConnection({
  host: config['spring.datasource.url'].split('//')[1].split(':')[0],
  port: config['spring.datasource.url'].split(':')[3].split('/')[0],
  user: config['spring.datasource.username'],
  password: config['spring.datasource.password'],
  database: config['spring.datasource.url'].split('/')[3]
});

// 执行修复SQL
async function fixExamTeacherRelation() {
  try {
    console.log('🔧 开始修复exams表与teachers表的关联...');
    
    // 读取修复脚本
    const fixSql = fs.readFileSync('fix-exam-teacher-relation.sql', 'utf8');
    
    // 分割SQL语句并执行
    const sqlStatements = fixSql.split(';').filter(statement => statement.trim());
    
    for (const sql of sqlStatements) {
      console.log(`\n执行SQL: ${sql}`);
      try {
        await connection.promise().query(sql);
        console.log('✅ 执行成功');
      } catch (err) {
        console.log(`⚠️  执行可能存在问题: ${err.message}`);
      }
    }
    
    // 验证修复结果
    console.log('\n🔍 验证修复结果:');
    
    // 1. 检查exams表是否包含teacher_id字段
    const [columns] = await connection.promise().query('DESCRIBE exams;');
    const hasTeacherId = columns.some(col => col.Field === 'teacher_id');
    console.log(`   - exams表是否包含teacher_id字段: ${hasTeacherId ? '是' : '否'}`);
    
    // 2. 检查外键关系是否存在
    const [foreignKeys] = await connection.promise().query(`
      SELECT CONSTRAINT_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
      FROM information_schema.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'exams' AND REFERENCED_TABLE_NAME = 'teachers';
    `);
    
    if (foreignKeys.length > 0) {
      console.log('   - 外键关系已建立:');
      foreignKeys.forEach(fk => {
        console.log(`     * ${fk.CONSTRAINT_NAME}: ${fk.COLUMN_NAME} -> ${fk.REFERENCED_TABLE_NAME}.${fk.REFERENCED_COLUMN_NAME}`);
      });
    } else {
      console.log('   - 外键关系未建立');
    }
    
    // 3. 查看exams表的完整结构
    console.log('\n📊 exams表的当前结构:');
    columns.forEach(col => {
      console.log(`   - ${col.Field} ${col.Type} ${col.Null} ${col.Key} ${col.Default} ${col.Extra}`);
    });
    
    console.log('\n✅ 修复完成！');
    
  } catch (error) {
    console.error('❌ 修复过程中发生错误:', error.message);
  } finally {
    connection.end();
  }
}

// 执行修复
fixExamTeacherRelation();
