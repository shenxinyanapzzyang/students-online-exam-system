package com.senxinyan.repository;

import com.senxinyan.entity.Exam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

@Repository
public interface ExamRepository extends JpaRepository<Exam, Long> {
    // 查找所有活跃的考试
    List<Exam> findByIsActiveTrue();
    
    // 根据开始时间和结束时间查找考试（进行中的考试）
    List<Exam> findByIsActiveTrueAndStartTimeBeforeAndEndTimeAfter(Date currentTime1, Date currentTime2);
    
    // 查找即将开始的考试（未来24小时内）
    List<Exam> findByIsActiveTrueAndStartTimeAfterAndStartTimeBefore(Date currentTime, Date futureTime);
    
    // 查找已结束的考试
    List<Exam> findByIsActiveTrueAndEndTimeBefore(Date currentTime);
}