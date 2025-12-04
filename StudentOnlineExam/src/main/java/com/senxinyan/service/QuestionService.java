package com.senxinyan.service;

import com.senxinyan.entity.Question;
import java.util.List;
import java.util.Optional;

public interface QuestionService {
    // 创建题目
    Question createQuestion(Question question);
    
    // 更新题目
    Question updateQuestion(Question question);
    
    // 删除题目
    void deleteQuestion(Long id);
    
    // 根据ID查找题目
    Optional<Question> findById(Long id);
    
    // 获取所有题目
    List<Question> findAll();
    
    // 根据科目查找题目
    List<Question> findBySubject(String subject);
    
    // 根据题目类型查找题目
    List<Question> findByType(Question.QuestionType type);
    
    // 根据科目和类型查找题目
    List<Question> findBySubjectAndType(String subject, Question.QuestionType type);
    
    // 随机获取指定数量的题目用于练习
    List<Question> getRandomQuestionsBySubject(String subject, int count);
    
    // 验证题目答案
    boolean verifyAnswer(Long questionId, String userAnswer);
    
    // 批量创建题目
    List<Question> batchCreateQuestions(List<Question> questions);
}