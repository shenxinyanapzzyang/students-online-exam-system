package com.senxinyan.controller;

import com.senxinyan.dto.ApiResponse;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student-exams")
public class StudentExamController {

    @GetMapping
    public ApiResponse<?> getStudentExams(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) Long examId,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String sort,
            HttpSession session) {
        // 模拟数据，实际项目中应从数据库获取
        List<Map<String, Object>> studentExams = new ArrayList<>();
        
        // 构建模拟数据
        for (int i = 1; i <= 5; i++) {
            Map<String, Object> studentExam = new HashMap<>();
            studentExam.put("id", i);
            studentExam.put("examTitle", "Java基础测试" + i);
            studentExam.put("studentName", "学生" + i);
            studentExam.put("dailyScore", 85.0);
            studentExam.put("examScore", 90.0);
            studentExam.put("totalScore", 87.5);
            studentExam.put("submittedAt", "2025-12-11T10:30:00Z");
            studentExams.add(studentExam);
        }
        
        // 构建分页响应
        Map<String, Object> result = new HashMap<>();
        result.put("content", studentExams);
        result.put("totalPages", 1);
        result.put("totalElements", studentExams.size());
        result.put("currentPage", page);
        
        return ApiResponse.success("获取学生试卷列表成功", result);
    }
    
    @GetMapping("/{id}")
    public ApiResponse<?> getStudentExamById(@PathVariable Long id, HttpSession session) {
        // 模拟数据，实际项目中应从数据库获取
        Map<String, Object> studentExam = new HashMap<>();
        studentExam.put("id", id);
        studentExam.put("examTitle", "Java基础测试" + id);
        studentExam.put("studentName", "学生" + id);
        studentExam.put("dailyScore", 85.0);
        studentExam.put("examScore", 90.0);
        studentExam.put("totalScore", 87.5);
        studentExam.put("submittedAt", "2025-12-11T10:30:00Z");
        
        return ApiResponse.success("获取学生试卷详情成功", studentExam);
    }
    
    @PutMapping("/{id}")
    public ApiResponse<?> updateStudentExam(@PathVariable Long id, @RequestBody Map<String, Object> request, HttpSession session) {
        // 模拟更新，实际项目中应更新数据库
        return ApiResponse.success("学生试卷更新成功");
    }
    
    @DeleteMapping("/{id}")
    public ApiResponse<?> deleteStudentExam(@PathVariable Long id, HttpSession session) {
        // 模拟删除，实际项目中应删除数据库记录
        return ApiResponse.success("学生试卷删除成功");
    }
}