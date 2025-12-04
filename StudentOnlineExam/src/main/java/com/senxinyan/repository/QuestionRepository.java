package com.senxinyan.repository;

import com.senxinyan.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {
    // 根据科目查找题目
    List<Question> findBySubject(String subject);
    
    // 根据题目类型查找题目
    List<Question> findByType(Question.QuestionType type);
    
    // 根据科目和类型查找题目
    List<Question> findBySubjectAndType(String subject, Question.QuestionType type);
    
    // 获取指定数量的题目（用于练习）
    List<Question> findTop50BySubject(String subject);
}