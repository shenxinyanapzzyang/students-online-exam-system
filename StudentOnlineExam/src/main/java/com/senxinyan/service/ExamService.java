package com.senxinyan.service;

import com.senxinyan.entity.Exam;
import com.senxinyan.entity.Question;
import java.util.List;
import java.util.Optional;

public interface ExamService {
    // 创建考试
    Exam createExam(Exam exam);
    
    // 更新考试信息
    Exam updateExam(Exam exam);
    
    // 删除考试
    void deleteExam(Long id);
    
    // 根据ID查找考试
    Optional<Exam> findById(Long id);
    
    // 获取所有考试
    List<Exam> findAll();
    
    // 获取活跃的考试（未结束且已开始）
    List<Exam> findActiveExams();
    
    // 获取进行中的考试（对当前用户而言）
    List<Exam> findOngoingExams(Long userId);
    
    // 获取即将开始的考试
    List<Exam> findUpcomingExams();
    
    // 获取已结束的考试
    List<Exam> findPastExams();
    
    // 向考试添加题目
    void addQuestionToExam(Long examId, Question question);
    
    // 从考试移除题目
    void removeQuestionFromExam(Long examId, Long questionId);
    
    // 获取考试题目列表
    List<Question> getExamQuestions(Long examId);
}