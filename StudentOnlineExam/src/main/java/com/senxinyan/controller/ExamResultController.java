package com.senxinyan.controller;

import com.senxinyan.entity.Exam;
import com.senxinyan.entity.ExamResult;
import com.senxinyan.entity.User;
import com.senxinyan.service.ExamResultService;
import com.senxinyan.service.ExamService;
import com.senxinyan.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/exam-results")
public class ExamResultController {

    @Autowired
    private ExamResultService examResultService;

    @Autowired
    private ExamService examService;

    @GetMapping
    public ApiResponse<?> getAllExamResults(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) Long examId,
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) String sort,
            HttpSession session) {
        // 模拟数据，实际项目中应从数据库获取
        List<Map<String, Object>> results = new ArrayList<>();
        
        // 构建模拟数据
        for (int i = 1; i <= 5; i++) {
            Map<String, Object> result = new HashMap<>();
            result.put("id", i);
            result.put("examId", 1L);
            result.put("userId", i);
            result.put("username", "学生" + i);
            result.put("examTitle", "Java基础测试");
            result.put("score", 85.0);
            result.put("totalScore", 100.0);
            result.put("submittedAt", "2025-12-11T10:30:00Z");
            results.add(result);
        }
        
        // 构建分页响应
        Map<String, Object> response = new HashMap<>();
        response.put("content", results);
        response.put("totalPages", 1);
        response.put("totalElements", results.size());
        response.put("currentPage", page);
        
        return ApiResponse.success("获取考试结果列表成功", response);
    }

    @GetMapping("/{id}")
    public ApiResponse<?> getExamResultById(@PathVariable Long id) {
        Optional<ExamResult> resultOptional = examResultService.findById(id);
        if (resultOptional.isPresent()) {
            return ApiResponse.success("获取考试结果成功", resultOptional.get());
        } else {
            return ApiResponse.error("考试结果不存在");
        }
    }

    @GetMapping("/user")
    public ApiResponse<?> getUserExamResults(HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) {
            return ApiResponse.error("用户未登录");
        }
        List<ExamResult> results = examResultService.findByUser(user);
        return ApiResponse.success("获取用户考试结果成功", results);
    }

    @GetMapping("/user/exam/{examId}")
    public ApiResponse<?> getUserExamResultByExamId(@PathVariable Long examId, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) {
            return ApiResponse.error("用户未登录");
        }
        
        Optional<Exam> examOptional = examService.findById(examId);
        if (examOptional.isPresent()) {
            Exam exam = examOptional.get();
            Optional<ExamResult> resultOptional = examResultService.findByUserAndExam(user, exam);
            if (resultOptional.isPresent()) {
                return ApiResponse.success("获取用户特定考试结果成功", resultOptional.get());
            } else {
                return ApiResponse.error("用户未参加该考试");
            }
        } else {
            return ApiResponse.error("考试不存在");
        }
    }

    @GetMapping("/exam/{examId}")
    public ApiResponse<?> getExamResultsByExamId(@PathVariable Long examId) {
        Optional<Exam> examOptional = examService.findById(examId);
        if (examOptional.isPresent()) {
            Exam exam = examOptional.get();
            List<ExamResult> results = examResultService.findByExam(exam);
            return ApiResponse.success("获取考试所有结果成功", results);
        } else {
            return ApiResponse.error("考试不存在");
        }
    }

    @GetMapping("/user/status/{status}")
    public ApiResponse<?> getUserExamResultsByStatus(@PathVariable String status, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) {
            return ApiResponse.error("用户未登录");
        }
        
        try {
            ExamResult.ExamStatus examStatus = ExamResult.ExamStatus.valueOf(status.toUpperCase());
            List<ExamResult> results = examResultService.findByUserAndStatus(user, examStatus);
            return ApiResponse.success("获取用户特定状态考试结果成功", results);
        } catch (IllegalArgumentException e) {
            return ApiResponse.error("无效的状态值");
        }
    }

    @PostMapping("/start/{examId}")
    public ApiResponse<?> startExam(@PathVariable Long examId, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) {
            return ApiResponse.error("用户未登录");
        }
        
        Optional<Exam> examOptional = examService.findById(examId);
        if (examOptional.isPresent()) {
            Exam exam = examOptional.get();
            try {
                ExamResult result = examResultService.startExam(user, exam);
                return ApiResponse.success("开始考试成功", result);
            } catch (RuntimeException e) {
                return ApiResponse.error(e.getMessage());
            }
        } else {
            return ApiResponse.error("考试不存在");
        }
    }

    @PostMapping("/{id}/submit")
    public ApiResponse<?> submitExam(@PathVariable Long id, @RequestBody SubmitExamRequest request) {
        try {
            ExamResult result = examResultService.submitExam(id, request.getAnswers());
            return ApiResponse.success("提交考试成功", result);
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }

    @GetMapping("/check-started/{examId}")
    public ApiResponse<?> checkExamStarted(@PathVariable Long examId) {
        boolean started = examResultService.isExamStarted(examId);
        return ApiResponse.success("检查考试开始状态成功", started);
    }

    @GetMapping("/check-ended/{examId}")
    public ApiResponse<?> checkExamEnded(@PathVariable Long examId) {
        boolean ended = examResultService.isExamEnded(examId);
        return ApiResponse.success("检查考试结束状态成功", ended);
    }

    @GetMapping("/check-taken/{examId}")
    public ApiResponse<?> checkUserHasTakenExam(@PathVariable Long examId, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) {
            return ApiResponse.error("用户未登录");
        }
        
        Optional<Exam> examOptional = examService.findById(examId);
        if (examOptional.isPresent()) {
            Exam exam = examOptional.get();
            boolean hasTaken = examResultService.hasUserTakenExam(user, exam);
            return ApiResponse.success("检查用户是否参加过考试成功", hasTaken);
        } else {
            return ApiResponse.error("考试不存在");
        }
    }

    // 内部类用于接收提交考试请求
    static class SubmitExamRequest {
        private String answers;

        public String getAnswers() {
            return answers;
        }

        public void setAnswers(String answers) {
            this.answers = answers;
        }
    }
}