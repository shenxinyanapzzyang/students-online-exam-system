-- 学生在线考试系统测试数据插入语句

-- 向users表插入测试数据
INSERT INTO `users` (`username`, `password`, `email`, `student_id`, `created_at`) VALUES
('zhangsan', '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'zhangsan@example.com', '2021001', NOW()),
('lisi', '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'lisi@example.com', '2021002', NOW()),
('wangwu', '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'wangwu@example.com', '2021003', NOW()),
('zhaoliu', '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'zhaoliu@example.com', '2021004', NOW()),
('sunqi', '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'sunqi@example.com', '2021005', NOW());
-- 密码为: password (已使用BCrypt加密)

-- 向exams表插入测试数据
INSERT INTO `exams` (`title`, `description`, `start_time`, `end_time`, `duration_minutes`, `total_questions`, `total_score`, `is_active`, `created_at`) VALUES
('Java基础考试', '测试Java基础知识掌握程度', NOW() - INTERVAL 7 DAY, NOW() + INTERVAL 3 DAY, 90, 50, 100.0, 1, NOW() - INTERVAL 10 DAY),
('数据库原理考试', '测试数据库基础知识和SQL技能', NOW() - INTERVAL 5 DAY, NOW() + INTERVAL 5 DAY, 120, 60, 100.0, 1, NOW() - INTERVAL 8 DAY),
('计算机网络考试', '测试计算机网络基础知识', NOW() - INTERVAL 3 DAY, NOW() + INTERVAL 7 DAY, 90, 45, 100.0, 1, NOW() - INTERVAL 6 DAY),
('操作系统考试', '测试操作系统原理知识', NOW() + INTERVAL 2 DAY, NOW() + INTERVAL 12 DAY, 120, 55, 100.0, 1, NOW() - INTERVAL 4 DAY),
('软件工程考试', '测试软件工程理论和实践能力', NOW() + INTERVAL 5 DAY, NOW() + INTERVAL 15 DAY, 120, 60, 100.0, 1, NOW() - INTERVAL 2 DAY);

-- 向questions表插入测试数据
INSERT INTO `questions` (`content`, `type`, `option_a`, `option_b`, `option_c`, `option_d`, `answer`, `score`, `subject`) VALUES
('Java中，哪个类是所有类的父类？', 'SINGLE_CHOICE', 'java.lang.Object', 'java.lang.Class', 'java.lang.String', 'java.lang.System', 'A', 2.0, 'Java'),
('以下哪些是Java的基本数据类型？', 'MULTIPLE_CHOICE', 'int', 'String', 'boolean', 'char', 'A,C,D', 3.0, 'Java'),
('MySQL中，主键约束可以确保数据的唯一性。', 'TRUE_FALSE', 'true', 'false', NULL, NULL, 'true', 1.0, '数据库'),
('IP地址192.168.1.1属于哪个网络类别？', 'SINGLE_CHOICE', 'A类', 'B类', 'C类', 'D类', 'C', 2.0, '计算机网络'),
('在TCP/IP协议栈中，哪一层负责端到端的连接建立？', 'SINGLE_CHOICE', '物理层', '数据链路层', '网络层', '传输层', 'D', 2.0, '计算机网络'),
('进程的三种基本状态是？', 'FILL_BLANK', NULL, NULL, NULL, NULL, '就绪、运行、阻塞', 3.0, '操作系统'),
('SQL中，用于查询数据的语句是？', 'SINGLE_CHOICE', 'INSERT', 'SELECT', 'UPDATE', 'DELETE', 'B', 2.0, '数据库'),
('软件工程中，瀑布模型的正确顺序是？', 'SINGLE_CHOICE', '设计-需求-编码-测试-维护', '需求-设计-编码-测试-维护', '需求-编码-设计-测试-维护', '测试-设计-编码-需求-维护', 'B', 2.0, '软件工程'),
('Java中，线程的生命周期包括哪些状态？', 'MULTIPLE_CHOICE', '新建状态', '就绪状态', '运行状态', '阻塞状态', 'A,B,C,D', 3.0, 'Java'),
('简述数据库事务的四大特性。', 'ESSAY', NULL, NULL, NULL, NULL, '原子性、一致性、隔离性、持久性', 5.0, '数据库');

-- 向exam_questions表插入测试数据（建立考试和题目的关联）
INSERT INTO `exam_questions` (`exam_id`, `question_id`) VALUES
(1, 1), (1, 2), (1, 9),  -- Java基础考试包含的题目
(2, 3), (2, 7), (2, 10), -- 数据库原理考试包含的题目
(3, 4), (3, 5),         -- 计算机网络考试包含的题目
(4, 6),                 -- 操作系统考试包含的题目
(5, 8);                 -- 软件工程考试包含的题目

-- 向exam_results表插入测试数据
INSERT INTO `exam_results` (`user_id`, `exam_id`, `start_time`, `submit_time`, `score`, `answers`, `status`) VALUES
(1, 1, NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY + INTERVAL 85 MINUTE, 85.0, '{"1":"A","2":"A,C,D","9":"A,B,C,D"}', 'COMPLETED'),
(1, 2, NOW() - INTERVAL 1 DAY, NOW() - INTERVAL 1 DAY + INTERVAL 110 MINUTE, 78.0, '{"3":"true","7":"B","10":"原子性、一致性、隔离性、持久性"}', 'COMPLETED'),
(2, 1, NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY + INTERVAL 90 MINUTE, 92.0, '{"1":"A","2":"A,C,D","9":"A,B,C,D"}', 'COMPLETED'),
(2, 3, NOW() - INTERVAL 1 DAY, NULL, NULL, '{"4":"C"}', 'IN_PROGRESS'),
(3, 1, NOW() - INTERVAL 3 DAY, NOW() - INTERVAL 3 DAY + INTERVAL 88 MINUTE, 80.0, '{"1":"A","2":"A,C","9":"A,B,C"}', 'COMPLETED'),
(4, 2, NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY + INTERVAL 115 MINUTE, 75.0, '{"3":"true","7":"B","10":"原子性、一致性、隔离性"}', 'COMPLETED'),
(5, 3, NOW() - INTERVAL 1 DAY, NOW() - INTERVAL 1 DAY + INTERVAL 85 MINUTE, 88.0, '{"4":"C","5":"D"}', 'COMPLETED'),
(3, 2, NULL, NULL, NULL, NULL, 'NOT_STARTED'),
(4, 3, NULL, NULL, NULL, NULL, 'NOT_STARTED'),
(5, 1, NULL, NULL, NULL, NULL, 'NOT_STARTED');

-- 向study_materials表插入测试数据
INSERT INTO `study_materials` (`title`, `description`, `file_path`, `file_size`, `file_type`, `subject`, `download_count`, `created_at`) VALUES
('Java核心技术卷I', 'Java语言基础知识详解，适合初学者', '/uploads/java-core-volume-1.pdf', 52428800, 'pdf', 'Java', 128, NOW() - INTERVAL 30 DAY),
('MySQL数据库教程', 'MySQL数据库基础知识与实践', '/uploads/mysql-tutorial.pdf', 35651584, 'pdf', '数据库', 95, NOW() - INTERVAL 25 DAY),
('计算机网络基础', '计算机网络原理与应用', '/uploads/computer-network-basics.pdf', 44040192, 'pdf', '计算机网络', 82, NOW() - INTERVAL 20 DAY),
('操作系统原理', '操作系统核心概念与实现原理', '/uploads/operating-system-principles.pdf', 48793600, 'pdf', '操作系统', 76, NOW() - INTERVAL 15 DAY),
('软件工程导论', '软件工程基本概念与实践方法', '/uploads/software-engineering-intro.pdf', 38010880, 'pdf', '软件工程', 68, NOW() - INTERVAL 10 DAY);