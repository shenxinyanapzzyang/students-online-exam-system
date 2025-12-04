package com.senxinyan.service.impl;

import com.senxinyan.entity.Exam;
import com.senxinyan.entity.Question;
import com.senxinyan.repository.ExamRepository;
import com.senxinyan.repository.QuestionRepository;
import com.senxinyan.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class ExamServiceImpl implements ExamService {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Override
    public Exam createExam(Exam exam) {
        // 初始化题目列表
        if (exam.getQuestions() == null) {
            exam.setQuestions(new ArrayList<>());
        }
        return examRepository.save(exam);
    }

    @Override
    public Exam updateExam(Exam exam) {
        return examRepository.save(exam);
    }

    @Override
    public void deleteExam(Long id) {
        examRepository.deleteById(id);
    }

    @Override
    public Optional<Exam> findById(Long id) {
        return examRepository.findById(id);
    }

    @Override
    public List<Exam> findAll() {
        return examRepository.findAll();
    }

    @Override
    public List<Exam> findActiveExams() {
        return examRepository.findByIsActiveTrue();
    }

    @Override
    public List<Exam> findOngoingExams(Long userId) {
        // 这里简化处理，实际实现中需要结合ExamResult来判断用户是否在进行该考试
        Date now = Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant());
        return examRepository.findByIsActiveTrueAndStartTimeBeforeAndEndTimeAfter(now, now);
    }

    @Override
    public List<Exam> findUpcomingExams() {
        Date now = Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant());
        Date future = Date.from(LocalDateTime.now().plusHours(24).atZone(ZoneId.systemDefault()).toInstant());
        return examRepository.findByIsActiveTrueAndStartTimeAfterAndStartTimeBefore(now, future);
    }

    @Override
    public List<Exam> findPastExams() {
        Date now = Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant());
        return examRepository.findByIsActiveTrueAndEndTimeBefore(now);
    }

    @Override
    public void addQuestionToExam(Long examId, Question question) {
        Optional<Exam> examOptional = examRepository.findById(examId);
        if (examOptional.isPresent()) {
            Exam exam = examOptional.get();
            exam.getQuestions().add(question);
            examRepository.save(exam);
        } else {
            throw new RuntimeException("考试不存在");
        }
    }

    @Override
    public void removeQuestionFromExam(Long examId, Long questionId) {
        Optional<Exam> examOptional = examRepository.findById(examId);
        if (examOptional.isPresent()) {
            Exam exam = examOptional.get();
            exam.getQuestions().removeIf(q -> q.getId().equals(questionId));
            examRepository.save(exam);
        } else {
            throw new RuntimeException("考试不存在");
        }
    }

    @Override
    public List<Question> getExamQuestions(Long examId) {
        Optional<Exam> examOptional = examRepository.findById(examId);
        if (examOptional.isPresent()) {
            return examOptional.get().getQuestions();
        } else {
            throw new RuntimeException("考试不存在");
        }
    }
}