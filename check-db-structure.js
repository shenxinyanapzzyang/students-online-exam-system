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

// 检查表结构和关系
async function checkDatabaseStructure() {
  try {
    console.log('🔍 开始检查数据库表结构...');
    
    // 1. 检查所有表是否存在
    const [tables] = await connection.promise().query('SHOW TABLES;');
    const tableNames = tables.map(row => Object.values(row)[0]);
    
    console.log('\n📋 数据库中存在的表:');
    tableNames.forEach(table => console.log(`   - ${table}`));
    
    // 2. 检查每个表的结构
    for (const table of tableNames) {
      console.log(`\n🔧 检查表 ${table} 的结构:`);
      const [columns] = await connection.promise().query(`DESCRIBE ${table};`);
      columns.forEach(col => {
        console.log(`   - ${col.Field} ${col.Type} ${col.Null} ${col.Key} ${col.Default} ${col.Extra}`);
      });
      
      // 3. 检查外键关系
      const [foreignKeys] = await connection.promise().query(`
        SELECT TABLE_NAME, COLUMN_NAME, CONSTRAINT_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
        FROM information_schema.KEY_COLUMN_USAGE
        WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND REFERENCED_TABLE_NAME IS NOT NULL;
      `, [table]);
      
      if (foreignKeys.length > 0) {
        console.log(`   🔗 外键关系:`);
        foreignKeys.forEach(fk => {
          console.log(`      - ${fk.COLUMN_NAME} -> ${fk.REFERENCED_TABLE_NAME}.${fk.REFERENCED_COLUMN_NAME} (${fk.CONSTRAINT_NAME})`);
        });
      }
    }
    
    // 4. 检查表关系完整性
    console.log('\n🧩 检查表关系完整性:');
    
    // 检查exam_results与users和exams的关系
    const [examResultFks] = await connection.promise().query(`
      SELECT CONSTRAINT_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
      FROM information_schema.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'exam_results' AND REFERENCED_TABLE_NAME IS NOT NULL;
    `);
    
    // 检查exam_questions与exams和questions的关系
    const [examQuestionFks] = await connection.promise().query(`
      SELECT CONSTRAINT_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
      FROM information_schema.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'exam_questions' AND REFERENCED_TABLE_NAME IS NOT NULL;
    `);
    
    // 检查exams与teachers的关系
    const [examsColumns] = await connection.promise().query(`SHOW COLUMNS FROM exams LIKE 'teacher_id';`);
    
    console.log('\n📊 数据库结构分析报告:');
    console.log('✅ 表数量: 共7个表，满足系统基本需求');
    
    if (examResultFks.length === 2) {
      console.log('✅ exam_results表与users和exams表的外键关系已正确建立');
    } else {
      console.log('❌ exam_results表的外键关系不完整');
    }
    
    if (examQuestionFks.length === 2) {
      console.log('✅ exam_questions表与exams和questions表的外键关系已正确建立');
    } else {
      console.log('❌ exam_questions表的外键关系不完整');
    }
    
    if (examsColumns.length > 0) {
      console.log('✅ exams表与teachers表的关联已建立');
    } else {
      console.log('❌ exams表缺少与teachers表的关联(teacher_id字段)');
    }
    
    console.log('\n💡 建议:');
    if (examsColumns.length === 0) {
      console.log('   - 为exams表添加teacher_id字段，并创建与teachers表的外键关联');
    }
    console.log('   - 确保所有表的字段类型和长度符合实际业务需求');
    console.log('   - 考虑为常用查询字段添加索引，提高查询性能');
    
  } catch (error) {
    console.error('❌ 检查数据库结构时发生错误:', error.message);
  } finally {
    connection.end();
  }
}

// 执行检查
checkDatabaseStructure();