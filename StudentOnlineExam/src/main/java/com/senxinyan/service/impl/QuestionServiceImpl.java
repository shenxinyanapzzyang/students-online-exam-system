package com.senxinyan.service.impl;

import com.senxinyan.entity.Question;
import com.senxinyan.repository.QuestionRepository;
import com.senxinyan.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class QuestionServiceImpl implements QuestionService {

    @Autowired
    private QuestionRepository questionRepository;

    @Override
    public Question createQuestion(Question question) {
        return questionRepository.save(question);
    }

    @Override
    public Question updateQuestion(Question question) {
        return questionRepository.save(question);
    }

    @Override
    public void deleteQuestion(Long id) {
        questionRepository.deleteById(id);
    }

    @Override
    public Optional<Question> findById(Long id) {
        return questionRepository.findById(id);
    }

    @Override
    public List<Question> findAll() {
        return questionRepository.findAll();
    }

    @Override
    public List<Question> findBySubject(String subject) {
        return questionRepository.findBySubject(subject);
    }

    @Override
    public List<Question> findByType(Question.QuestionType type) {
        return questionRepository.findByType(type);
    }

    @Override
    public List<Question> findBySubjectAndType(String subject, Question.QuestionType type) {
        return questionRepository.findBySubjectAndType(subject, type);
    }

    @Override
    public List<Question> getRandomQuestionsBySubject(String subject, int count) {
        // 实际实现中应该使用数据库的随机查询，这里简化处理
        List<Question> questions = questionRepository.findBySubject(subject);
        if (questions.size() <= count) {
            return questions;
        }
        
        // 随机选择count个题目
        Random random = new Random();
        List<Question> result = new java.util.ArrayList<>(count);
        for (int i = 0; i < count && i < questions.size(); i++) {
            int index = random.nextInt(questions.size());
            result.add(questions.remove(index));
        }
        return result;
    }

    @Override
    public boolean verifyAnswer(Long questionId, String userAnswer) {
        Optional<Question> questionOptional = questionRepository.findById(questionId);
        if (questionOptional.isPresent()) {
            Question question = questionOptional.get();
            // 根据题目类型验证答案
            switch (question.getType()) {
                case SINGLE_CHOICE:
                case TRUE_FALSE:
                case FILL_BLANK:
                case ESSAY:
                    return question.getAnswer().equalsIgnoreCase(userAnswer.trim());
                case MULTIPLE_CHOICE:
                    // 多选题需要比较答案集合（忽略顺序）
                    String[] correctAnswers = question.getAnswer().split(",");
                    String[] userAnswers = userAnswer.split(",");
                    java.util.Set<String> correctSet = java.util.Arrays.stream(correctAnswers).map(String::trim).collect(java.util.stream.Collectors.toSet());
                    java.util.Set<String> userSet = java.util.Arrays.stream(userAnswers).map(String::trim).collect(java.util.stream.Collectors.toSet());
                    return correctSet.equals(userSet);
                default:
                    return false;
            }
        }
        return false;
    }

    @Override
    @Transactional
    public List<Question> batchCreateQuestions(List<Question> questions) {
        return questionRepository.saveAll(questions);
    }
}