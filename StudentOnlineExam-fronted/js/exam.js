// 在线考试答题相关JavaScript

// 考试状态和数据
let examState = {
    examId: null,
    examName: '',
    timeRemaining: 120, // 考试剩余时间（分钟）
    currentQuestion: 1,
    totalQuestions: 0,
    questions: [], // 存储从API获取的题目
    answers: {}, // 存储用户答案
    questionStatus: {} // 存储题目状态：unanswered, answered, marked
};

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

// 生成模拟考试数据
function generateMockExamData() {
    return {
        id: 1,
        title: 'Java基础考试',
        description: '测试Java基础知识掌握程度',
        durationMinutes: 90,
        totalScore: 100,
        questions: [
            {
                id: 1,
                content: 'Java中，哪个类是所有类的父类？',
                type: 'SINGLE_CHOICE',
                optionA: 'java.lang.Object',
                optionB: 'java.lang.Class',
                optionC: 'java.lang.String',
                optionD: 'java.lang.System',
                answer: 'A',
                score: 5
            },
            {
                id: 2,
                content: '以下哪些是Java的基本数据类型？',
                type: 'MULTIPLE_CHOICE',
                optionA: 'int',
                optionB: 'String',
                optionC: 'boolean',
                optionD: 'char',
                answer: 'A,C,D',
                score: 10
            },
            {
                id: 3,
                content: 'MySQL中，主键约束可以确保数据的唯一性。',
                type: 'TRUE_FALSE',
                optionA: 'true',
                optionB: 'false',
                answer: 'true',
                score: 2
            },
            {
                id: 4,
                content: '进程的三种基本状态是__________、__________和__________。',
                type: 'FILL_BLANK',
                answer: '就绪、运行、阻塞',
                score: 8
            },
            {
                id: 5,
                content: '简述Java中抽象类和接口的区别。',
                type: 'ESSAY',
                answer: '1. 抽象类可以有构造方法，接口没有；2. 抽象类可以有普通方法，接口方法默认是抽象的；3. 抽象类可以有成员变量，接口变量默认是public static final；4. 一个类只能继承一个抽象类，但可以实现多个接口。',
                score: 15
            }
        ]
    };
}

// 从API获取考试信息
async function fetchExamInfo(examId) {
    try {
        console.log('开始获取考试信息...');
        // 模拟API请求，使用模拟数据
        const mockExam = generateMockExamData();
        examState.examId = mockExam.id;
        examState.examName = mockExam.title;
        examState.timeRemaining = mockExam.durationMinutes;
        
        // 更新考试头部信息
        document.querySelector('.exam-title h2').textContent = mockExam.title;
        document.querySelector('.exam-meta span:nth-child(1)').textContent = `考试时长：${mockExam.durationMinutes}分钟`;
        document.querySelector('.exam-meta span:nth-child(2)').textContent = `总分：${mockExam.totalScore}分`;
        
        // 更新考试状态
        document.querySelector('.exam-status').textContent = '进行中';
    } catch (error) {
        console.error('获取考试信息失败:', error);
        showToast('获取考试信息失败', 'error');
        // 跳回考试列表页
        setTimeout(() => {
            window.location.href = 'exams.html';
        }, 2000);
    }
}

// 从API获取考试题目
async function fetchExamQuestions(examId) {
    try {
        console.log('开始获取考试题目...');
        // 模拟API请求，使用模拟数据
        const mockExam = generateMockExamData();
        examState.questions = mockExam.questions;
        examState.totalQuestions = mockExam.questions.length;
        
        // 初始化题目状态
        initQuestionStatus();
        
        // 生成题目导航
        generateQuestionNavigation();
        
        // 进入第一题
        goToQuestion(1);
    } catch (error) {
        console.error('获取考试题目失败:', error);
        showToast('获取考试题目失败', 'error');
    }
}

// 初始化题目状态
function initQuestionStatus() {
    for (let i = 1; i <= examState.totalQuestions; i++) {
        examState.questionStatus[i] = 'unanswered';
    }
}

// 开始考试计时器
function startExamTimer() {
    const timerElement = document.getElementById('exam-timer');
    let totalSeconds = examState.timeRemaining * 60;
    
    const timerInterval = setInterval(() => {
        totalSeconds--;
        
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            timerElement.textContent = '00:00';
            timerElement.classList.add('time-up');
            // 时间到，自动提交考试
            confirmSubmitExam(true);
            return;
        }
        
        // 警告：剩余10分钟时，计时器变红
        if (totalSeconds <= 600 && !timerElement.classList.contains('warning')) {
            timerElement.classList.add('warning');
        }
        
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
    
    return timerInterval;
}

// 生成题目导航
function generateQuestionNavigation() {
    const questionNumbersContainer = document.querySelector('.question-numbers');
    if (!questionNumbersContainer) return;
    
    // 清空现有内容
    questionNumbersContainer.innerHTML = '';
    
    // 生成题目按钮
    for (let i = 1; i <= examState.totalQuestions; i++) {
        const questionButton = document.createElement('button');
        questionButton.className = `question-btn ${examState.questionStatus[i]}`;
        questionButton.textContent = i;
        questionButton.setAttribute('data-question', i);
        
        // 添加点击事件
        questionButton.addEventListener('click', () => {
            goToQuestion(i);
        });
        
        questionNumbersContainer.appendChild(questionButton);
    }
}

// 前往指定题目
function goToQuestion(questionNumber) {
    // 更新当前题目
    examState.currentQuestion = questionNumber;
    
    // 更新UI高亮当前题目按钮
    document.querySelectorAll('.question-btn').forEach(btn => {
        btn.classList.remove('active');
        const btnNumber = parseInt(btn.getAttribute('data-question'));
        if (btnNumber === questionNumber) {
            btn.classList.add('active');
        }
    });
    
    // 获取考试表单和题目容器
    const examForm = document.getElementById('exam-form');
    if (examForm) {
        const question = examState.questions[questionNumber - 1];
        
        // 清空现有表单内容
        examForm.innerHTML = '';
        
        // 模拟题目切换效果
        examForm.style.opacity = '0';
        examForm.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            // 创建题目元素
            const questionItem = document.createElement('div');
            questionItem.className = 'question-item active';
            questionItem.setAttribute('data-question', questionNumber);
            
            // 题目头部
            const questionHeader = document.createElement('div');
            questionHeader.className = 'question-header';
            questionHeader.innerHTML = `
                <span class="question-number">${questionNumber}.</span>
                <span class="question-type">${getQuestionTypeText(question.type)}</span>
                <span class="question-score">(${question.score}分)</span>
                <button type="button" class="mark-btn" id="mark-question" title="标记此题">标记此题</button>
            `;
            
            // 题目内容
            const questionBody = document.createElement('div');
            questionBody.className = 'question-body';
            
            // 题目文本
            const questionText = document.createElement('p');
            questionText.textContent = question.content;
            questionBody.appendChild(questionText);
            
            // 根据题目类型添加选项
            switch(question.type) {
                case 'SINGLE_CHOICE':
                    const singleOptions = document.createElement('div');
                    singleOptions.className = 'options';
                    singleOptions.innerHTML = `
                        <label class="option">
                            <input type="radio" name="q${questionNumber}" value="A">
                            <span>A. ${question.optionA}</span>
                        </label>
                        <label class="option">
                            <input type="radio" name="q${questionNumber}" value="B">
                            <span>B. ${question.optionB}</span>
                        </label>
                        <label class="option">
                            <input type="radio" name="q${questionNumber}" value="C">
                            <span>C. ${question.optionC}</span>
                        </label>
                        <label class="option">
                            <input type="radio" name="q${questionNumber}" value="D">
                            <span>D. ${question.optionD}</span>
                        </label>
                    `;
                    questionBody.appendChild(singleOptions);
                    break;
                
                case 'MULTIPLE_CHOICE':
                    const multipleOptions = document.createElement('div');
                    multipleOptions.className = 'options';
                    multipleOptions.innerHTML = `
                        <label class="option">
                            <input type="checkbox" name="q${questionNumber}" value="A">
                            <span>A. ${question.optionA}</span>
                        </label>
                        <label class="option">
                            <input type="checkbox" name="q${questionNumber}" value="B">
                            <span>B. ${question.optionB}</span>
                        </label>
                        <label class="option">
                            <input type="checkbox" name="q${questionNumber}" value="C">
                            <span>C. ${question.optionC}</span>
                        </label>
                        <label class="option">
                            <input type="checkbox" name="q${questionNumber}" value="D">
                            <span>D. ${question.optionD}</span>
                        </label>
                    `;
                    questionBody.appendChild(multipleOptions);
                    break;
                
                case 'TRUE_FALSE':
                    const tfOptions = document.createElement('div');
                    tfOptions.className = 'options';
                    tfOptions.innerHTML = `
                        <label class="option">
                            <input type="radio" name="q${questionNumber}" value="true">
                            <span>正确</span>
                        </label>
                        <label class="option">
                            <input type="radio" name="q${questionNumber}" value="false">
                            <span>错误</span>
                        </label>
                    `;
                    questionBody.appendChild(tfOptions);
                    break;
                
                case 'FILL_BLANK':
                    const blankInput = document.createElement('div');
                    blankInput.className = 'fill-blanks';
                    blankInput.innerHTML = `
                        <input type="text" id="q${questionNumber}" class="blank-input" placeholder="请在此输入您的答案...">
                    `;
                    questionBody.appendChild(blankInput);
                    break;
                
                case 'ESSAY':
                    const essayInput = document.createElement('textarea');
                    essayInput.name = `q${questionNumber}`;
                    essayInput.rows = 6;
                    essayInput.className = 'essay-input';
                    essayInput.placeholder = '请在此输入您的答案...';
                    questionBody.appendChild(essayInput);
                    break;
            }
            
            // 组装题目元素
            questionItem.appendChild(questionHeader);
            questionItem.appendChild(questionBody);
            examForm.appendChild(questionItem);
            
            // 恢复可见性
            examForm.style.opacity = '1';
            
            // 绑定答案变化事件
            bindAnswerEvents(questionNumber, getQuestionType(question.type));
            
            // 恢复之前的答案
            restoreAnswer(questionNumber, getQuestionType(question.type));
            
            // 绑定标记按钮事件
            document.getElementById('mark-question').addEventListener('click', toggleMarkQuestion);
        }, 300);
    }
    
    // 更新上一题/下一题按钮状态
    updateNavigationButtons();
}

// 根据题目类型获取题目类型文本
function getQuestionTypeText(type) {
    const typeMap = {
        'SINGLE_CHOICE': '单选题',
        'MULTIPLE_CHOICE': '多选题',
        'TRUE_FALSE': '判断题',
        'FILL_BLANK': '填空题',
        'ESSAY': '简答题'
    };
    return typeMap[type] || '单选题';
}

// 根据题目类型获取类型数字
function getQuestionType(type) {
    const typeMap = {
        'SINGLE_CHOICE': 1,
        'MULTIPLE_CHOICE': 2,
        'TRUE_FALSE': 3,
        'FILL_BLANK': 4,
        'ESSAY': 5
    };
    return typeMap[type] || 1;
}

// 渲染题目内容
function renderQuestionContent(question, questionNumber) {
    const questionContent = document.getElementById('question-content');
    if (!questionContent) return;
    
    let contentHTML = `<p>${question.content}</p>`;
    
    switch(question.type) {
        case 'SINGLE_CHOICE':
            contentHTML += `
                <div class="answer-options">
                    <label><input type="radio" name="q${questionNumber}" value="A"> A. ${question.optionA}</label>
                    <label><input type="radio" name="q${questionNumber}" value="B"> B. ${question.optionB}</label>
                    <label><input type="radio" name="q${questionNumber}" value="C"> C. ${question.optionC}</label>
                    <label><input type="radio" name="q${questionNumber}" value="D"> D. ${question.optionD}</label>
                </div>
            `;
            break;
        case 'MULTIPLE_CHOICE':
            contentHTML += `
                <div class="answer-options">
                    <label><input type="checkbox" name="q${questionNumber}" value="A"> A. ${question.optionA}</label>
                    <label><input type="checkbox" name="q${questionNumber}" value="B"> B. ${question.optionB}</label>
                    <label><input type="checkbox" name="q${questionNumber}" value="C"> C. ${question.optionC}</label>
                    <label><input type="checkbox" name="q${questionNumber}" value="D"> D. ${question.optionD}</label>
                </div>
            `;
            break;
        case 'TRUE_FALSE':
            contentHTML += `
                <div class="answer-options">
                    <label><input type="radio" name="q${questionNumber}" value="true"> 正确</label>
                    <label><input type="radio" name="q${questionNumber}" value="false"> 错误</label>
                </div>
            `;
            break;
        case 'FILL_BLANK':
            contentHTML += `
                <div class="answer-options">
                    <input type="text" id="q${questionNumber}" class="fill-answer">
                </div>
            `;
            break;
        case 'ESSAY':
            contentHTML += `
                <div class="answer-options">
                    <textarea id="q${questionNumber}" class="essay-answer" rows="6"></textarea>
                </div>
            `;
            break;
    }
    
    questionContent.innerHTML = contentHTML;
}

// 绑定答案变化事件
function bindAnswerEvents(questionNumber, questionType) {
    const inputs = document.querySelectorAll(`[name="q${questionNumber}"], #q${questionNumber}`);
    
    inputs.forEach(input => {
        input.addEventListener('change', function() {
            // 更新答案
            saveAnswer(questionNumber, questionType);
            
            // 更新题目状态
            updateQuestionStatus(questionNumber, 'answered');
        });
    });
}

// 保存答案
function saveAnswer(questionNumber, questionType) {
    switch(questionType) {
        case 1: // 单选
        case 3: // 判断
            const selectedRadio = document.querySelector(`[name="q${questionNumber}"]:checked`);
            if (selectedRadio) {
                examState.answers[questionNumber] = selectedRadio.value;
            }
            break;
        case 2: // 多选
            const selectedCheckboxes = document.querySelectorAll(`[name="q${questionNumber}"]:checked`);
            examState.answers[questionNumber] = Array.from(selectedCheckboxes).map(cb => cb.value);
            break;
        case 4: // 填空
        case 5: // 简答
            const inputField = document.getElementById(`q${questionNumber}`);
            if (inputField) {
                examState.answers[questionNumber] = inputField.value;
            }
            break;
    }
}

// 恢复之前的答案
function restoreAnswer(questionNumber, questionType) {
    const savedAnswer = examState.answers[questionNumber];
    if (!savedAnswer) return;
    
    switch(questionType) {
        case 1: // 单选
        case 3: // 判断
            const radioInput = document.querySelector(`[name="q${questionNumber}"][value="${savedAnswer}"]`);
            if (radioInput) radioInput.checked = true;
            break;
        case 2: // 多选
            if (Array.isArray(savedAnswer)) {
                savedAnswer.forEach(value => {
                    const checkbox = document.querySelector(`[name="q${questionNumber}"][value="${value}"]`);
                    if (checkbox) checkbox.checked = true;
                });
            }
            break;
        case 4: // 填空
        case 5: // 简答
            const inputField = document.getElementById(`q${questionNumber}`);
            if (inputField) inputField.value = savedAnswer;
            break;
    }
}

// 更新题目状态
function updateQuestionStatus(questionNumber, status) {
    examState.questionStatus[questionNumber] = status;
    
    // 更新题目按钮样式
    const questionButton = document.querySelector(`.question-btn[data-question="${questionNumber}"]`);
    if (questionButton) {
        // 移除所有状态类
        ['unanswered', 'answered', 'marked'].forEach(cls => {
            questionButton.classList.remove(cls);
        });
        
        // 添加新状态类
        questionButton.classList.add(status);
    }
}

// 更新导航按钮状态
function updateNavigationButtons() {
    const prevButton = document.getElementById('prev-question');
    const nextButton = document.getElementById('next-question');
    
    if (prevButton) {
        prevButton.disabled = examState.currentQuestion === 1;
    }
    
    if (nextButton) {
        nextButton.disabled = examState.currentQuestion === examState.totalQuestions;
    }
}

// 切换到上一题
function goToPrevQuestion() {
    if (examState.currentQuestion > 1) {
        goToQuestion(examState.currentQuestion - 1);
    }
}

// 切换到下一题
function goToNextQuestion() {
    if (examState.currentQuestion < examState.totalQuestions) {
        goToQuestion(examState.currentQuestion + 1);
    }
}

// 标记/取消标记当前题目
function toggleMarkQuestion() {
    const currentStatus = examState.questionStatus[examState.currentQuestion];
    const newStatus = currentStatus === 'marked' ? 
        (examState.answers[examState.currentQuestion] ? 'answered' : 'unanswered') : 
        'marked';
    
    updateQuestionStatus(examState.currentQuestion, newStatus);
    
    // 更新标记按钮文本
    const markButton = document.getElementById('mark-question');
    if (markButton) {
        markButton.textContent = newStatus === 'marked' ? '取消标记' : '标记此题';
    }
}

// 保存当前答案
function saveCurrentAnswer() {
    // 获取当前题目
    const currentQuestion = examState.questions[examState.currentQuestion - 1];
    // 获取当前题目类型
    const questionType = getQuestionType(currentQuestion.type);
    
    // 保存当前答案
    saveAnswer(examState.currentQuestion, questionType);
    
    // 更新题目状态
    updateQuestionStatus(examState.currentQuestion, 'answered');
    
    // 显示保存成功提示
    showToast('答案已保存');
}

// 显示Toast消息
function showToast(message) {
    // 创建Toast元素
    let toast = document.getElementById('exam-toast');
    
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'exam-toast';
        toast.className = 'exam-toast';
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            left: 50%;
            transform: translateX(-50%);
            background-color: rgba(0, 0, 0, 0.7);
            color: white;
            padding: 12px 20px;
            border-radius: 4px;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(toast);
    }
    
    // 设置消息内容
    toast.textContent = message;
    
    // 显示Toast
    toast.style.opacity = '1';
    
    // 3秒后隐藏
    setTimeout(() => {
        toast.style.opacity = '0';
    }, 3000);
}

// 确认提交考试
function confirmSubmitExam(isAutoSubmit = false) {
    let message = '';
    if (isAutoSubmit) {
        message = '考试时间已到，即将自动提交答卷！';
    } else {
        // 检查是否有未答题目
        const unansweredCount = Object.values(examState.questionStatus).filter(status => status === 'unanswered').length;
        
        if (unansweredCount > 0) {
            message = `您还有 ${unansweredCount} 道题目未作答，确定要提交答卷吗？`;
        } else {
            message = '确定要提交答卷吗？提交后将无法修改答案。';
        }
    }
    
    // 强制自动提交
    if (isAutoSubmit) {
        submitExam();
        return;
    }
    
    if (confirm(message)) {
        submitExam();
    }
}

// 提交考试
async function submitExam() {
    // 收集所有答案
    const finalAnswers = {
        examId: examState.examId,
        userId: localStorage.getItem('username') || 'student1',
        answers: examState.answers,
        startTime: new Date().toISOString(),
        endTime: new Date().toISOString()
    };
    
    // 模拟提交过程
    const submitButton = document.getElementById('submit-exam');
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = '提交中...';
    }
    
    // 显示提交中提示
    showToast('正在提交答卷，请稍候...');
    
    try {
        // 调用API提交考试答案
        const result = await apiRequest('/exam-results', 'POST', finalAnswers);
        
        // 跳转到考试结果页面
        showToast('答卷提交成功！', 'success');
        setTimeout(() => {
            window.location.href = 'exams.html';
        }, 2000);
    } catch (error) {
        console.error('提交考试失败:', error);
        showToast('提交考试失败，请稍后重试', 'error');
        
        // 恢复提交按钮状态
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = '提交答卷';
        }
    }
}

// 绑定事件
function bindEvents() {
    // 导航按钮事件
    document.getElementById('prev-question')?.addEventListener('click', goToPrevQuestion);
    document.getElementById('next-question')?.addEventListener('click', goToNextQuestion);
    document.getElementById('save-exam')?.addEventListener('click', saveCurrentAnswer);
    document.getElementById('submit-exam')?.addEventListener('click', confirmSubmitExam);
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        // 阻止表单内的快捷键
        if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
        
        switch(e.key) {
            case 'ArrowLeft':
                goToPrevQuestion();
                break;
            case 'ArrowRight':
                goToNextQuestion();
                break;
            case 'm':
            case 'M':
                toggleMarkQuestion();
                break;
            case 's':
            case 'S':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    saveCurrentAnswer();
                }
                break;
        }
    });
    
    // 禁用右键菜单
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });
    
    // 防止刷新页面
    window.addEventListener('beforeunload', function(e) {
        e.preventDefault();
        e.returnValue = '';
        return '您确定要离开吗？未提交的答案可能会丢失。';
    });
}

// 页面加载完成后初始化
async function initExam() {
    // 获取URL参数中的examId
    const params = getUrlParams();
    const examId = params.examId;
    
    if (!examId) {
        showToast('缺少考试ID', 'error');
        // 跳回考试列表页
        setTimeout(() => {
            window.location.href = 'exams.html';
        }, 2000);
        return;
    }
    
    // 从API获取考试信息
    await fetchExamInfo(examId);
    
    // 从API获取考试题目
    await fetchExamQuestions(examId);
    
    // 开始计时器
    const timerInterval = startExamTimer();
    
    // 绑定事件
    bindEvents();
    
    // 定期自动保存答案
    setInterval(saveCurrentAnswer, 60000); // 每分钟自动保存
}

// 如果是直接在浏览器中运行，自动初始化
window.addEventListener('DOMContentLoaded', async () => {
    await initExam();
});