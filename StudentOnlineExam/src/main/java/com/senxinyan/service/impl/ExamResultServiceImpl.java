package com.senxinyan.service.impl;

import com.senxinyan.entity.Exam;
import com.senxinyan.entity.ExamResult;
import com.senxinyan.entity.Question;
import com.senxinyan.entity.User;
import com.senxinyan.repository.ExamRepository;
import com.senxinyan.repository.ExamResultRepository;
import com.senxinyan.service.ExamResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class ExamResultServiceImpl implements ExamResultService {

    @Autowired
    private ExamResultRepository examResultRepository;

    @Autowired
    private ExamRepository examRepository;

    @Override
    public ExamResult startExam(User user, Exam exam) {
        // 检查考试是否已开始
        if (!isExamStarted(exam.getId())) {
            throw new RuntimeException("考试尚未开始");
        }

        // 检查考试是否已结束
        if (isExamEnded(exam.getId())) {
            throw new RuntimeException("考试已结束");
        }

        // 检查用户是否已参加过该考试
        if (hasUserTakenExam(user, exam)) {
            throw new RuntimeException("您已参加过该考试");
        }

        // 创建新的考试结果
        ExamResult examResult = new ExamResult();
        examResult.setUser(user);
        examResult.setExam(exam);
        examResult.setStartTime(new Date());
        examResult.setStatus(ExamResult.ExamStatus.IN_PROGRESS);
        examResult.setAnswers(""); // 初始为空
        examResult.setScore(0.0);

        return examResultRepository.save(examResult);
    }

    @Override
    @Transactional
    public ExamResult submitExam(Long resultId, String answers) {
        Optional<ExamResult> resultOptional = examResultRepository.findById(resultId);
        if (resultOptional.isPresent()) {
            ExamResult examResult = resultOptional.get();

            // 检查考试是否已提交
            if (examResult.getStatus() == ExamResult.ExamStatus.COMPLETED) {
                throw new RuntimeException("考试已提交，无法重复提交");
            }

            // 设置提交时间
            examResult.setSubmitTime(new Date());
            // 保存用户答案
            examResult.setAnswers(answers);
            // 计算成绩
            double score = calculateScore(answers, examResult.getExam());
            examResult.setScore(score);
            // 更新状态为已完成
            examResult.setStatus(ExamResult.ExamStatus.COMPLETED);

            return examResultRepository.save(examResult);
        } else {
            throw new RuntimeException("考试结果不存在");
        }
    }

    @Override
    public ExamResult updateExamResult(ExamResult examResult) {
        return examResultRepository.save(examResult);
    }

    @Override
    public Optional<ExamResult> findById(Long id) {
        return examResultRepository.findById(id);
    }

    @Override
    public List<ExamResult> findByUser(User user) {
        return examResultRepository.findByUser(user);
    }

    @Override
    public Optional<ExamResult> findByUserAndExam(User user, Exam exam) {
        return examResultRepository.findByUserAndExam(user, exam);
    }

    @Override
    public List<ExamResult> findByUserAndStatus(User user, ExamResult.ExamStatus status) {
        return examResultRepository.findByUserAndStatus(user, status);
    }

    @Override
    public List<ExamResult> findByExam(Exam exam) {
        return examResultRepository.findByExam(exam);
    }

    @Override
    public double calculateScore(String answers, Exam exam) {
        // 解析用户答案
        Map<Long, String> userAnswerMap = parseAnswers(answers);
        double totalScore = 0.0;

        // 遍历考试题目，计算得分
        for (Question question : exam.getQuestions()) {
            String userAnswer = userAnswerMap.get(question.getId());
            if (userAnswer != null && userAnswer.equalsIgnoreCase(question.getAnswer().trim())) {
                totalScore += question.getScore();
            }
        }

        return Math.round(totalScore * 100.0) / 100.0; // 保留两位小数
    }

    @Override
    public boolean isExamStarted(Long examId) {
        Optional<Exam> examOptional = examRepository.findById(examId);
        if (examOptional.isPresent()) {
            Exam exam = examOptional.get();
            return !new Date().before(exam.getStartTime());
        }
        return false;
    }

    @Override
    public boolean isExamEnded(Long examId) {
        Optional<Exam> examOptional = examRepository.findById(examId);
        if (examOptional.isPresent()) {
            Exam exam = examOptional.get();
            return new Date().after(exam.getEndTime());
        }
        return false;
    }

    @Override
    public boolean hasUserTakenExam(User user, Exam exam) {
        return examResultRepository.findByUserAndExam(user, exam).isPresent();
    }

    private Map<Long, String> parseAnswers(String answers) {
        Map<Long, String> answerMap = new HashMap<>();
        // 简单解析答案字符串，假设格式为 "questionId:answer,questionId:answer"
        if (answers != null && !answers.isEmpty()) {
            String[] pairs = answers.split(",");
            for (String pair : pairs) {
                String[] parts = pair.split(":");
                if (parts.length == 2) {
                    try {
                        Long questionId = Long.parseLong(parts[0]);
                        answerMap.put(questionId, parts[1]);
                    } catch (NumberFormatException e) {
                        // 忽略无效格式
                    }
                }
            }
        }
        return answerMap;
    }
}