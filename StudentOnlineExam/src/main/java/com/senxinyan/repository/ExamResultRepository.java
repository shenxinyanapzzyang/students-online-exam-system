package com.senxinyan.repository;

import com.senxinyan.entity.Exam;
import com.senxinyan.entity.ExamResult;
import com.senxinyan.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ExamResultRepository extends JpaRepository<ExamResult, Long> {
    // 查找用户的所有考试结果
    List<ExamResult> findByUser(User user);
    
    // 查找用户在特定考试中的结果
    Optional<ExamResult> findByUserAndExam(User user, Exam exam);
    
    // 查找用户特定状态的考试结果
    List<ExamResult> findByUserAndStatus(User user, ExamResult.ExamStatus status);
    
    // 查找特定考试的所有结果
    List<ExamResult> findByExam(Exam exam);
}