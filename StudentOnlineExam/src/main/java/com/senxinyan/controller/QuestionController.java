package com.senxinyan.controller;

import com.senxinyan.entity.Question;
import com.senxinyan.service.QuestionService;
import com.senxinyan.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    @Autowired
    private QuestionService questionService;

    @GetMapping
    public ApiResponse<?> getAllQuestions() {
        List<Question> questions = questionService.findAll();
        return ApiResponse.success("获取题目列表成功", questions);
    }

    @GetMapping("/{id}")
    public ApiResponse<?> getQuestionById(@PathVariable Long id) {
        Optional<Question> questionOptional = questionService.findById(id);
        if (questionOptional.isPresent()) {
            return ApiResponse.success("获取题目信息成功", questionOptional.get());
        } else {
            return ApiResponse.error("题目不存在");
        }
    }

    @GetMapping("/subject/{subject}")
    public ApiResponse<?> getQuestionsBySubject(@PathVariable String subject) {
        List<Question> questions = questionService.findBySubject(subject);
        return ApiResponse.success("获取科目题目成功", questions);
    }

    @GetMapping("/type/{type}")
    public ApiResponse<?> getQuestionsByType(@PathVariable String type) {
        try {
            Question.QuestionType questionType = Question.QuestionType.valueOf(type.toUpperCase());
            List<Question> questions = questionService.findByType(questionType);
            return ApiResponse.success("获取类型题目成功", questions);
        } catch (IllegalArgumentException e) {
            return ApiResponse.error("无效的题目类型");
        }
    }

    @GetMapping("/subject/{subject}/type/{type}")
    public ApiResponse<?> getQuestionsBySubjectAndType(@PathVariable String subject, @PathVariable String type) {
        try {
            Question.QuestionType questionType = Question.QuestionType.valueOf(type.toUpperCase());
            List<Question> questions = questionService.findBySubjectAndType(subject, questionType);
            return ApiResponse.success("获取科目和类型题目成功", questions);
        } catch (IllegalArgumentException e) {
            return ApiResponse.error("无效的题目类型");
        }
    }

    @GetMapping("/practice/{subject}/{count}")
    public ApiResponse<?> getRandomQuestionsForPractice(@PathVariable String subject, @PathVariable int count) {
        List<Question> questions = questionService.getRandomQuestionsBySubject(subject, count);
        return ApiResponse.success("获取练习题目成功", questions);
    }

    @PostMapping
    public ApiResponse<?> createQuestion(@RequestBody Question question) {
        try {
            Question createdQuestion = questionService.createQuestion(question);
            return ApiResponse.success("创建题目成功", createdQuestion);
        } catch (Exception e) {
            return ApiResponse.error("创建题目失败: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ApiResponse<?> updateQuestion(@PathVariable Long id, @RequestBody Question question) {
        if (!id.equals(question.getId())) {
            return ApiResponse.error("路径ID与请求体ID不一致");
        }
        try {
            Question updatedQuestion = questionService.updateQuestion(question);
            return ApiResponse.success("更新题目成功", updatedQuestion);
        } catch (Exception e) {
            return ApiResponse.error("更新题目失败: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ApiResponse<?> deleteQuestion(@PathVariable Long id) {
        try {
            questionService.deleteQuestion(id);
            return ApiResponse.success("删除题目成功");
        } catch (Exception e) {
            return ApiResponse.error("删除题目失败: " + e.getMessage());
        }
    }

    @PostMapping("/batch")
    public ApiResponse<?> batchCreateQuestions(@RequestBody List<Question> questions) {
        try {
            List<Question> createdQuestions = questionService.batchCreateQuestions(questions);
            return ApiResponse.success("批量创建题目成功", createdQuestions);
        } catch (Exception e) {
            return ApiResponse.error("批量创建题目失败: " + e.getMessage());
        }
    }

    @PostMapping("/{id}/verify")
    public ApiResponse<?> verifyAnswer(@PathVariable Long id, @RequestBody AnswerVerificationRequest request) {
        try {
            boolean isCorrect = questionService.verifyAnswer(id, request.getAnswer());
            return ApiResponse.success("答案验证成功", isCorrect);
        } catch (Exception e) {
            return ApiResponse.error("答案验证失败: " + e.getMessage());
        }
    }

    // 内部类用于接收答案验证请求
    static class AnswerVerificationRequest {
        private String answer;

        public String getAnswer() {
            return answer;
        }

        public void setAnswer(String answer) {
            this.answer = answer;
        }
    }
}