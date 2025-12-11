-- 修复exams表与teachers表的关联问题

-- 1. 为exams表添加teacher_id字段
ALTER TABLE exams ADD COLUMN teacher_id bigint COMMENT '创建考试的教师ID';

-- 2. 创建外键关联
ALTER TABLE exams ADD CONSTRAINT fk_exam_teacher FOREIGN KEY (teacher_id) REFERENCES teachers (id) ON DELETE SET NULL;

-- 3. 可选：为teacher_id字段添加索引，提高查询效率
ALTER TABLE exams ADD INDEX idx_exam_teacher (teacher_id);

-- 4. 检查修复结果
DESCRIBE exams;

-- 5. 检查外键关系
SELECT TABLE_NAME, COLUMN_NAME, CONSTRAINT_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'exams' AND REFERENCED_TABLE_NAME IS NOT NULL;
