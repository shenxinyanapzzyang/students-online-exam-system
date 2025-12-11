-- 学生在线考试系统测试数据清理脚本

-- 1. 首先备份测试数据，以便需要时恢复
CREATE TABLE IF NOT EXISTS `users_backup` AS SELECT * FROM `users` WHERE username IN ('zhangsan', 'lisi', 'wangwu', 'zhaoliu', 'sunqi');
CREATE TABLE IF NOT EXISTS `exam_results_backup` AS SELECT * FROM `exam_results` WHERE user_id IN (SELECT id FROM `users` WHERE username IN ('zhangsan', 'lisi', 'wangwu', 'zhaoliu', 'sunqi'));

-- 2. 删除考试结果表中的测试用户数据
-- 由于exam_results表有外键约束，需要先删除考试结果
DELETE FROM `exam_results` WHERE user_id IN (SELECT id FROM `users` WHERE username IN ('zhangsan', 'lisi', 'wangwu', 'zhaoliu', 'sunqi'));

-- 3. 删除用户表中的测试用户数据
DELETE FROM `users` WHERE username IN ('zhangsan', 'lisi', 'wangwu', 'zhaoliu', 'sunqi');

-- 4. 验证清理结果
SELECT COUNT(*) AS `remaining_test_users` FROM `users` WHERE username IN ('zhangsan', 'lisi', 'wangwu', 'zhaoliu', 'sunqi');
SELECT COUNT(*) AS `remaining_test_exam_results` FROM `exam_results` WHERE user_id IN (SELECT id FROM `users` WHERE username IN ('zhangsan', 'lisi', 'wangwu', 'zhaoliu', 'sunqi'));

-- 5. 提示信息
-- 清理完成后，可以使用以下命令恢复备份数据（如果需要）：
-- INSERT INTO `users` SELECT * FROM `users_backup`;
-- INSERT INTO `exam_results` SELECT * FROM `exam_results_backup`;
-- 
-- 或者删除备份表：
-- DROP TABLE IF EXISTS `users_backup`;
-- DROP TABLE IF EXISTS `exam_results_backup`;
