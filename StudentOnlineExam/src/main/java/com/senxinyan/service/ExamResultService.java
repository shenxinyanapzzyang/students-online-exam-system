package com.senxinyan.service;

import com.senxinyan.entity.Exam;
import com.senxinyan.entity.ExamResult;
import com.senxinyan.entity.User;
import java.util.List;
import java.util.Optional;

public interface ExamResultService {
    // 创建考试结果（开始考试）
    ExamResult startExam(User user, Exam exam);
    
    // 提交考试结果
    ExamResult submitExam(Long resultId, String answers);
    
    // 更新考试结果
    ExamResult updateExamResult(ExamResult examResult);
    
    // 根据ID查找考试结果
    Optional<ExamResult> findById(Long id);
    
    // 获取用户的所有考试结果
    List<ExamResult> findByUser(User user);
    
    // 获取用户在特定考试中的结果
    Optional<ExamResult> findByUserAndExam(User user, Exam exam);
    
    // 获取用户特定状态的考试结果
    List<ExamResult> findByUserAndStatus(User user, ExamResult.ExamStatus status);
    
    // 获取特定考试的所有结果
    List<ExamResult> findByExam(Exam exam);
    
    // 自动计算考试成绩
    double calculateScore(String answers, Exam exam);
    
    // 检查考试是否已开始
    boolean isExamStarted(Long examId);
    
    // 检查考试是否已结束
    boolean isExamEnded(Long examId);
    
    // 检查用户是否已参加过该考试
    boolean hasUserTakenExam(User user, Exam exam);
}