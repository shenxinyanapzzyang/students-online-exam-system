-- 学生在线考试系统数据库建表语句

-- 创建用户表
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `password` varchar(100) NOT NULL COMMENT '密码',
  `email` varchar(100) NOT NULL COMMENT '邮箱',
  `student_id` varchar(20) NOT NULL COMMENT '学号',
  `created_at` datetime NOT NULL COMMENT '创建时间',
  `updated_at` datetime DEFAULT NULL COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_username` (`username`),
  UNIQUE KEY `idx_email` (`email`),
  UNIQUE KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建考试表
CREATE TABLE IF NOT EXISTS `exams` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '考试ID',
  `title` varchar(100) NOT NULL COMMENT '考试标题',
  `description` varchar(500) DEFAULT NULL COMMENT '考试描述',
  `start_time` datetime NOT NULL COMMENT '开始时间',
  `end_time` datetime NOT NULL COMMENT '结束时间',
  `duration_minutes` int NOT NULL COMMENT '考试时长(分钟)',
  `total_questions` int NOT NULL COMMENT '总题目数',
  `total_score` double NOT NULL COMMENT '总分',
  `is_active` tinyint NOT NULL DEFAULT 1 COMMENT '是否激活',
  `created_at` datetime NOT NULL COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_start_time` (`start_time`),
  KEY `idx_end_time` (`end_time`),
  KEY `idx_is_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建题目表
CREATE TABLE IF NOT EXISTS `questions` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '题目ID',
  `content` varchar(1000) NOT NULL COMMENT '题目内容',
  `type` varchar(50) NOT NULL COMMENT '题目类型(SINGLE_CHOICE, MULTIPLE_CHOICE, TRUE_FALSE, FILL_BLANK, ESSAY)',
  `option_a` varchar(500) DEFAULT NULL COMMENT '选项A',
  `option_b` varchar(500) DEFAULT NULL COMMENT '选项B',
  `option_c` varchar(500) DEFAULT NULL COMMENT '选项C',
  `option_d` varchar(500) DEFAULT NULL COMMENT '选项D',
  `answer` varchar(255) NOT NULL COMMENT '答案',
  `score` double NOT NULL COMMENT '分值',
  `subject` varchar(100) DEFAULT NULL COMMENT '科目',
  PRIMARY KEY (`id`),
  KEY `idx_subject` (`subject`),
  KEY `idx_type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建考试结果表
CREATE TABLE IF NOT EXISTS `exam_results` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '考试结果ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `exam_id` bigint NOT NULL COMMENT '考试ID',
  `start_time` datetime DEFAULT NULL COMMENT '开始答题时间',
  `submit_time` datetime DEFAULT NULL COMMENT '提交时间',
  `score` double DEFAULT NULL COMMENT '得分',
  `answers` varchar(4000) DEFAULT NULL COMMENT '答案(JSON格式)',
  `status` varchar(50) NOT NULL COMMENT '状态(NOT_STARTED, IN_PROGRESS, COMPLETED, TIME_OUT)',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_exam_id` (`exam_id`),
  KEY `idx_status` (`status`),
  UNIQUE KEY `idx_user_exam` (`user_id`,`exam_id`),
  CONSTRAINT `fk_exam_result_exam` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_exam_result_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建学习资料表
CREATE TABLE IF NOT EXISTS `study_materials` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '资料ID',
  `title` varchar(200) NOT NULL COMMENT '标题',
  `description` varchar(1000) DEFAULT NULL COMMENT '描述',
  `file_path` varchar(500) DEFAULT NULL COMMENT '文件路径',
  `file_size` bigint DEFAULT NULL COMMENT '文件大小',
  `file_type` varchar(50) DEFAULT NULL COMMENT '文件类型',
  `subject` varchar(100) DEFAULT NULL COMMENT '科目',
  `download_count` int NOT NULL DEFAULT 0 COMMENT '下载次数',
  `created_at` datetime NOT NULL COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_subject` (`subject`),
  KEY `idx_file_type` (`file_type`),
  KEY `idx_download_count` (`download_count`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建考试题目关联表(多对多关系)
CREATE TABLE IF NOT EXISTS `exam_questions` (
  `exam_id` bigint NOT NULL COMMENT '考试ID',
  `question_id` bigint NOT NULL COMMENT '题目ID',
  PRIMARY KEY (`exam_id`,`question_id`),
  KEY `idx_question_id` (`question_id`),
  CONSTRAINT `fk_exam_question_exam` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_exam_question_question` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;