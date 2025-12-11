-- 教师在线考试系统教师表SQL语句

-- 创建教师表
CREATE TABLE IF NOT EXISTS `teachers` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '教师ID',
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `password` varchar(100) NOT NULL COMMENT '密码',
  `email` varchar(100) NOT NULL COMMENT '邮箱',
  `teacher_id` varchar(20) NOT NULL COMMENT '工号',
  `name` varchar(50) NOT NULL COMMENT '姓名',
  `gender` varchar(10) DEFAULT NULL COMMENT '性别',
  `age` int DEFAULT NULL COMMENT '年龄',
  `phone` varchar(20) DEFAULT NULL COMMENT '联系电话',
  `department` varchar(100) DEFAULT NULL COMMENT '所属学院',
  `created_at` datetime NOT NULL COMMENT '创建时间',
  `updated_at` datetime DEFAULT NULL COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_username` (`username`),
  UNIQUE KEY `idx_email` (`email`),
  UNIQUE KEY `idx_teacher_id` (`teacher_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建教师与考试的关联关系（可选，若需要记录考试创建者）
-- ALTER TABLE `exams` ADD COLUMN `teacher_id` bigint DEFAULT NULL COMMENT '创建者ID';
-- ALTER TABLE `exams` ADD CONSTRAINT `fk_exam_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE SET NULL;

-- 插入示例教师数据
INSERT INTO `teachers` (`username`, `password`, `email`, `teacher_id`, `name`, `gender`, `age`, `phone`, `department`, `created_at`, `updated_at`)
VALUES 
('teacher001', '123456', 'teacher001@example.com', 'T2024001', '张老师', '男', 35, '13800138001', '计算机学院', NOW(), NOW()),
('teacher002', '123456', 'teacher002@example.com', 'T2024002', '李老师', '女', 32, '13800138002', '数学学院', NOW(), NOW()),
('teacher003', '123456', 'teacher003@example.com', 'T2024003', '王老师', '男', 40, '13800138003', '英语学院', NOW(), NOW());

-- 查询教师信息
-- SELECT * FROM `teachers`;

-- 根据工号查询教师
-- SELECT * FROM `teachers` WHERE `teacher_id` = 'T2024001';

-- 更新教师信息
-- UPDATE `teachers` SET `phone` = '13900139001', `updated_at` = NOW() WHERE `id` = 1;

-- 删除教师（注意：如果有外键关联，需要先处理关联数据）
-- DELETE FROM `teachers` WHERE `id` = 1;
