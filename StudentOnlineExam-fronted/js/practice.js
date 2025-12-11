// 练习页面相关JavaScript

// 获取URL参数
function getUrlParams() {
    const params = {};
    const queryString = window.location.search.substring(1);
    const pairs = queryString.split('&');
    pairs.forEach(pair => {
        const [key, value] = pair.split('=');
        params[decodeURIComponent(key)] = decodeURIComponent(value);
    });
    return params;
}

// 全局变量
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {};
let timerSeconds = 0;
let timerInterval = null;
let questionType = 'single';
let hasSubmittedCurrent = false;

// 根据题目类型获取API参数
function getQuestionTypeParam(type) {
    const typeMap = {
        single: 'SINGLE_CHOICE',
        multiple: 'MULTIPLE_CHOICE',
        judgment: 'TRUE_FALSE',
        blank: 'FILL_BLANK',
        essay: 'ESSAY'
    };
    return typeMap[type] || 'SINGLE_CHOICE';
}

// 从API获取题目数据
async function fetchQuestions(type) {
    try {
        const questionType = getQuestionTypeParam(type);
        const response = await apiRequest(`/questions?type=${questionType}`);
        return response.data || [];
    } catch (error) {
        console.error('获取题目失败:', error);
        showToast('获取题目失败，请稍后重试', 'error');
        return [];
    }
}

// 初始化页面
async function initPage() {
    // 获取URL参数中的题目类型
    const params = getUrlParams();
    questionType = params.type || 'single';
    
    // 设置页面标题
    const typeTitles = {
        single: '单选题练习',
        multiple: '多选题练习',
        judgment: '判断题练习',
        blank: '填空题练习',
        essay: '简答题练习'
    };
    
    const typeTexts = {
        single: '单选题',
        multiple: '多选题',
        judgment: '判断题',
        blank: '填空题',
        essay: '简答题'
    };
    
    document.getElementById('practice-title').textContent = typeTitles[questionType] || '题库练习';
    document.getElementById('question-type-text').textContent = typeTexts[questionType] || '单选题';
    
    // 从API获取对应类型的题目
    currentQuestions = await fetchQuestions(questionType);
    
    if (currentQuestions.length === 0) {
        document.getElementById('question-content').textContent = '暂无该类型题目';
        document.getElementById('options-container').style.display = 'none';
        document.getElementById('judgment-container').style.display = 'none';
        document.getElementById('blank-container').style.display = 'none';
        document.getElementById('essay-container').style.display = 'none';
        document.getElementById('submit-btn').disabled = true;
        document.getElementById('next-btn').disabled = true;
        document.getElementById('prev-btn').disabled = true;
        return;
    }
    
    // 初始化用户答案
    currentQuestions.forEach(question => {
        userAnswers[question.id] = {
            answer: null,
            isCorrect: null,
            submitted: false
        };
    });
    
    // 渲染题目导航
    renderQuestionNavigation();
    
    // 显示第一道题
    showQuestion(0);
    
    // 启动计时器
    startTimer();
    
    // 绑定事件监听器
    bindEventListeners();
    
    // 检查登录状态
    checkLoginStatus();
}

// 渲染题目导航
function renderQuestionNavigation() {
    const container = document.getElementById('question-numbers');
    container.innerHTML = '';
    
    currentQuestions.forEach((question, index) => {
        const button = document.createElement('button');
        button.className = 'question-number-btn';
        button.textContent = index + 1;
        button.dataset.index = index;
        
        if (index === currentQuestionIndex) {
            button.classList.add('current');
        }
        
        if (userAnswers[question.id] && userAnswers[question.id].submitted) {
            button.classList.add('answered');
        }
        
        button.addEventListener('click', () => {
            showQuestion(parseInt(button.dataset.index));
        });
        
        container.appendChild(button);
    });
}

// 显示指定索引的题目
function showQuestion(index) {
    if (index < 0 || index >= currentQuestions.length) return;
    
    currentQuestionIndex = index;
    const question = currentQuestions[index];
    
    // 更新当前题目信息
    document.getElementById('current-question').textContent = index + 1;
    document.getElementById('total-questions').textContent = currentQuestions.length;
    document.getElementById('question-content').textContent = question.content;
    
    // 隐藏所有类型的答题区域
    document.getElementById('options-container').style.display = 'none';
    document.getElementById('judgment-container').style.display = 'none';
    document.getElementById('blank-container').style.display = 'none';
    document.getElementById('essay-container').style.display = 'none';
    
    // 隐藏反馈信息
    document.getElementById('feedback').style.display = 'none';
    
    // 根据题目类型显示对应的答题区域
    switch (question.type) {
        case 'SINGLE_CHOICE':
            renderOptions(question);
            document.getElementById('options-container').style.display = 'flex';
            break;
        case 'MULTIPLE_CHOICE':
            renderOptions(question);
            document.getElementById('options-container').style.display = 'flex';
            break;
        case 'TRUE_FALSE':
            // 重置判断题选项
            const judgmentOptions = document.querySelectorAll('.judgment-option');
            judgmentOptions.forEach(option => option.classList.remove('selected'));
            
            // 如果用户已有答案，选中对应选项
            if (userAnswers[question.id] && userAnswers[question.id].answer) {
                const selectedOption = Array.from(judgmentOptions).find(
                    option => option.dataset.value === userAnswers[question.id].answer
                );
                if (selectedOption) {
                    selectedOption.classList.add('selected');
                }
            }
            
            document.getElementById('judgment-container').style.display = 'flex';
            break;
        case 'FILL_BLANK':
            const blankInput = document.querySelector('.blank-input');
            blankInput.value = userAnswers[question.id] && userAnswers[question.id].answer || '';
            document.getElementById('blank-container').style.display = 'block';
            break;
        case 'ESSAY':
            const essayInput = document.querySelector('.essay-input');
            essayInput.value = userAnswers[question.id] && userAnswers[question.id].answer || '';
            document.getElementById('essay-container').style.display = 'block';
            break;
    }
    
    // 更新按钮状态
    updateButtonStates();
    
    // 更新题目导航
    renderQuestionNavigation();
    
    // 更新提交按钮状态
    hasSubmittedCurrent = userAnswers[question.id] && userAnswers[question.id].submitted;
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.textContent = hasSubmittedCurrent ? '已提交' : '提交答案';
    submitBtn.disabled = hasSubmittedCurrent;
    
    // 如果已经提交，显示反馈
    if (hasSubmittedCurrent) {
        showFeedback(question.id);
    }
}

// 渲染选项（单选题和多选题）
function renderOptions(question) {
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    // 准备选项数据
    const options = [
        { letter: 'A', content: question.optionA },
        { letter: 'B', content: question.optionB },
        { letter: 'C', content: question.optionC },
        { letter: 'D', content: question.optionD }
    ];
    
    options.forEach(option => {
        const optionItem = document.createElement('div');
        optionItem.className = 'option-item';
        optionItem.dataset.letter = option.letter;
        
        const optionLetter = document.createElement('div');
        optionLetter.className = 'option-letter';
        optionLetter.textContent = option.letter;
        
        const optionContent = document.createElement('div');
        optionContent.className = 'option-content';
        optionContent.textContent = option.content;
        
        optionItem.appendChild(optionLetter);
        optionItem.appendChild(optionContent);
        
        // 处理单选题
        if (question.type === 'SINGLE_CHOICE') {
            optionItem.addEventListener('click', () => {
                // 如果已提交，不允许更改
                if (hasSubmittedCurrent) return;
                
                // 移除其他选项的选中状态
                const allOptions = document.querySelectorAll('.option-item');
                allOptions.forEach(opt => opt.classList.remove('selected'));
                
                // 添加当前选项的选中状态
                optionItem.classList.add('selected');
            });
        } 
        // 处理多选题
        else if (question.type === 'MULTIPLE_CHOICE') {
            optionItem.addEventListener('click', () => {
                // 如果已提交，不允许更改
                if (hasSubmittedCurrent) return;
                
                // 切换选中状态
                optionItem.classList.toggle('selected');
            });
        }
        
        // 如果用户已有答案，选中对应选项
        const userAnswer = userAnswers[question.id]?.answer;
        if (userAnswer) {
            if (question.type === 'SINGLE_CHOICE' && userAnswer === option.letter) {
                optionItem.classList.add('selected');
            } else if (question.type === 'MULTIPLE_CHOICE') {
                const selectedLetters = userAnswer.split(',');
                if (selectedLetters.includes(option.letter)) {
                    optionItem.classList.add('selected');
                }
            }
        }
        
        container.appendChild(optionItem);
    });
}

// 获取用户当前的答案
function getUserAnswer() {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    switch (currentQuestion.type) {
        case 'SINGLE_CHOICE':
            const selectedSingleOption = document.querySelector('.option-item.selected');
            return selectedSingleOption ? selectedSingleOption.dataset.letter : null;
        case 'MULTIPLE_CHOICE':
            const selectedOptions = document.querySelectorAll('.option-item.selected');
            if (selectedOptions.length === 0) return null;
            const selectedLetters = Array.from(selectedOptions).map(option => option.dataset.letter);
            return selectedLetters.sort().join(',');
        case 'TRUE_FALSE':
            const selectedJudgment = document.querySelector('.judgment-option.selected');
            return selectedJudgment ? selectedJudgment.dataset.value : null;
        case 'FILL_BLANK':
            return document.querySelector('.blank-input').value.trim();
        case 'ESSAY':
            return document.querySelector('.essay-input').value.trim();
        default:
            return null;
    }
}

// 提交答案
function submitAnswer() {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    const userAnswer = getUserAnswer();
    
    if (!userAnswer) {
        alert('请选择或输入答案后再提交');
        return;
    }
    
    // 检查答案是否正确
    const isCorrect = compareAnswers(userAnswer, currentQuestion.answer);
    
    // 保存用户答案
    userAnswers[currentQuestion.id] = {
        answer: userAnswer,
        isCorrect: isCorrect,
        submitted: true
    };
    
    // 更新状态
    hasSubmittedCurrent = true;
    document.getElementById('submit-btn').textContent = '已提交';
    document.getElementById('submit-btn').disabled = true;
    
    // 显示反馈
    showFeedback(currentQuestion.id);
    
    // 更新题目导航
    renderQuestionNavigation();
    
    // 启用下一题按钮
    document.getElementById('next-btn').disabled = false;
}

// 比较答案
function compareAnswers(userAnswer, correctAnswer) {
    if (questionType === 'blank' || questionType === 'essay') {
        // 填空题和简答题进行简单的包含关键词比较
        const userLower = userAnswer.toLowerCase();
        const correctLower = correctAnswer.toLowerCase();
        
        // 对于填空题，检查关键词是否存在
        if (questionType === 'blank') {
            const keywords = correctLower.split('、').map(k => k.trim());
            return keywords.every(keyword => userLower.includes(keyword));
        }
        
        // 对于简答题，检查主要要点是否覆盖
        const mainPoints = [
            '原子性', '一致性', '隔离性', '持久性',  // 数据库事务
            '死锁', '预防', '资源',                      // 死锁相关
            'http', '协议', '请求', '响应',               // HTTP相关
            '面向对象', '封装', '继承', '多态',             // OOP相关
            'osi', 'tcp/ip', '模型', '层'                 // 网络模型相关
        ];
        
        const userPoints = mainPoints.filter(point => userLower.includes(point));
        const correctPoints = mainPoints.filter(point => correctLower.includes(point));
        
        // 如果用户回答包含至少50%的主要要点，认为基本正确
        return userPoints.length >= correctPoints.length * 0.5;
    }
    
    // 其他题型直接比较
    return userAnswer === correctAnswer;
}

// 显示答题反馈
function showFeedback(questionId) {
    const feedback = document.getElementById('feedback');
    const result = document.querySelector('.feedback-result');
    const answer = document.querySelector('.feedback-answer span');
    const explanation = document.querySelector('.feedback-explanation span');
    
    const userAnswer = userAnswers[questionId];
    const question = currentQuestions.find(q => q.id === questionId);
    
    if (userAnswer && question) {
        if (userAnswer.isCorrect) {
            feedback.className = 'feedback correct';
            result.textContent = '✓ 回答正确！';
        } else {
            feedback.className = 'feedback incorrect';
            result.textContent = '✗ 回答错误';
        }
        
        answer.textContent = question.answer;
        explanation.textContent = question.explanation;
        
        feedback.style.display = 'block';
    }
}

// 更新按钮状态
function updateButtonStates() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === currentQuestions.length - 1;
    
    // 如果当前题目已提交，可以直接进入下一题
    const currentQuestion = currentQuestions[currentQuestionIndex];
    if (userAnswers[currentQuestion.id] && userAnswers[currentQuestion.id].submitted) {
        nextBtn.disabled = false;
    }
}

// 切换到上一题
function goToPrevQuestion() {
    if (currentQuestionIndex > 0) {
        showQuestion(currentQuestionIndex - 1);
    }
}

// 切换到下一题
function goToNextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        showQuestion(currentQuestionIndex + 1);
    }
}

// 启动计时器
function startTimer() {
    timerInterval = setInterval(() => {
        timerSeconds++;
        updateTimerDisplay();
    }, 1000);
}

// 更新计时器显示
function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
    const seconds = (timerSeconds % 60).toString().padStart(2, '0');
    document.getElementById('timer-display').textContent = `${minutes}:${seconds}`;
}

// 绑定事件监听器
function bindEventListeners() {
    // 提交按钮
    document.getElementById('submit-btn').addEventListener('click', submitAnswer);
    
    // 上一题按钮
    document.getElementById('prev-btn').addEventListener('click', goToPrevQuestion);
    
    // 下一题按钮
    document.getElementById('next-btn').addEventListener('click', goToNextQuestion);
    
    // 判断题选项
    const judgmentOptions = document.querySelectorAll('.judgment-option');
    judgmentOptions.forEach(option => {
        option.addEventListener('click', function() {
            if (hasSubmittedCurrent) return;
            
            judgmentOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    // 退出按钮
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    
    // ESC键返回上一页
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.history.back();
        }
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', async () => {
    await initPage();
});