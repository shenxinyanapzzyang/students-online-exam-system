package com.senxinyan.controller;

import com.senxinyan.entity.Exam;
import com.senxinyan.entity.Question;
import com.senxinyan.entity.User;
import com.senxinyan.service.ExamService;
import com.senxinyan.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/exams")
public class ExamController {

    @Autowired
    private ExamService examService;

    @GetMapping
    public ApiResponse<?> getAllExams(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status,
            HttpSession session) {
        List<Exam> exams = examService.findAll();
        
        // 构建分页响应
        Map<String, Object> result = new HashMap<>();
        result.put("content", exams);
        result.put("totalPages", 1);
        result.put("totalElements", exams.size());
        result.put("currentPage", page);
        
        return ApiResponse.success("获取考试列表成功", result);
    }

    @GetMapping("/{id}")
    public ApiResponse<?> getExamById(@PathVariable Long id) {
        Optional<Exam> examOptional = examService.findById(id);
        if (examOptional.isPresent()) {
            return ApiResponse.success("获取考试信息成功", examOptional.get());
        } else {
            return ApiResponse.error("考试不存在");
        }
    }

    @GetMapping("/active")
    public ApiResponse<?> getActiveExams() {
        List<Exam> exams = examService.findActiveExams();
        return ApiResponse.success("获取活跃考试列表成功", exams);
    }

    @GetMapping("/upcoming")
    public ApiResponse<?> getUpcomingExams() {
        List<Exam> exams = examService.findUpcomingExams();
        return ApiResponse.success("获取即将开始的考试列表成功", exams);
    }

    @GetMapping("/past")
    public ApiResponse<?> getPastExams() {
        List<Exam> exams = examService.findPastExams();
        return ApiResponse.success("获取已结束的考试列表成功", exams);
    }

    @GetMapping("/ongoing")
    public ApiResponse<?> getOngoingExams(HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) {
            return ApiResponse.error("用户未登录");
        }
        List<Exam> exams = examService.findOngoingExams(user.getId());
        return ApiResponse.success("获取进行中的考试列表成功", exams);
    }

    @PostMapping
    public ApiResponse<?> createExam(@RequestBody Exam exam) {
        try {
            Exam createdExam = examService.createExam(exam);
            return ApiResponse.success("创建考试成功", createdExam);
        } catch (Exception e) {
            return ApiResponse.error("创建考试失败: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ApiResponse<?> updateExam(@PathVariable Long id, @RequestBody Exam exam) {
        if (!id.equals(exam.getId())) {
            return ApiResponse.error("路径ID与请求体ID不一致");
        }
        try {
            Exam updatedExam = examService.updateExam(exam);
            return ApiResponse.success("更新考试成功", updatedExam);
        } catch (Exception e) {
            return ApiResponse.error("更新考试失败: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ApiResponse<?> deleteExam(@PathVariable Long id) {
        try {
            examService.deleteExam(id);
            return ApiResponse.success("删除考试成功");
        } catch (Exception e) {
            return ApiResponse.error("删除考试失败: " + e.getMessage());
        }
    }

    @GetMapping("/{id}/questions")
    public ApiResponse<?> getExamQuestions(@PathVariable Long id) {
        try {
            List<Question> questions = examService.getExamQuestions(id);
            return ApiResponse.success("获取考试题目成功", questions);
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }

    @PostMapping("/{examId}/questions")
    public ApiResponse<?> addQuestionToExam(@PathVariable Long examId, @RequestBody Question question) {
        try {
            examService.addQuestionToExam(examId, question);
            return ApiResponse.success("添加题目成功");
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }

    @DeleteMapping("/{examId}/questions/{questionId}")
    public ApiResponse<?> removeQuestionFromExam(@PathVariable Long examId, @PathVariable Long questionId) {
        try {
            examService.removeQuestionFromExam(examId, questionId);
            return ApiResponse.success("移除题目成功");
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }
}