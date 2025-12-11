// 在线考试答题相关JavaScript

// 考试状态和数据
let examState = {
    timeRemaining: 120, // 考试剩余时间（分钟）
    currentQuestion: 1,
    totalQuestions: 30,
    answers: {}, // 存储用户答案
    questionStatus: {} // 存储题目状态：未答、已答、标记
};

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

// 题目导航已经在HTML中静态生成，此函数不再需要
// function generateQuestionNavigation() {
//     // ... 原函数内容 ...
// }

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
    
    // 显示对应的题目内容，隐藏其他题目
    document.querySelectorAll('.question-item').forEach(item => {
        const itemNumber = parseInt(item.getAttribute('data-question'));
        if (itemNumber === questionNumber) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // 更新上一题/下一题按钮状态
    updateNavigationButtons();
}

// 绑定答案变化事件
function bindAnswerEvents() {
    // 为所有选择题和判断题的输入元素绑定事件
    document.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(input => {
        input.addEventListener('change', function() {
            const questionNumber = parseInt(this.name.replace('q', ''));
            saveAnswer(questionNumber);
            updateQuestionStatus(questionNumber, 'answered');
        });
    });
    
    // 为填空题和简答题的输入元素绑定事件
    document.querySelectorAll('input[type="text"], textarea').forEach(input => {
        input.addEventListener('input', function() {
            const name = this.name || this.id;
            const questionNumber = parseInt(name.replace('q', ''));
            saveAnswer(questionNumber);
            updateQuestionStatus(questionNumber, 'answered');
        });
    });
}

// 保存答案
function saveAnswer(questionNumber) {
    const questionItem = document.querySelector(`.question-item[data-question="${questionNumber}"]`);
    if (!questionItem) return;
    
    // 检查是否为单选题或判断题（radio输入）
    const radioInputs = questionItem.querySelectorAll('input[type="radio"]');
    if (radioInputs.length > 0) {
        const selectedRadio = questionItem.querySelector('input[type="radio"]:checked');
        examState.answers[questionNumber] = selectedRadio ? selectedRadio.value : null;
        return;
    }
    
    // 检查是否为多选题（checkbox输入）
    const checkboxInputs = questionItem.querySelectorAll('input[type="checkbox"]');
    if (checkboxInputs.length > 0) {
        const selectedCheckboxes = questionItem.querySelectorAll('input[type="checkbox"]:checked');
        examState.answers[questionNumber] = Array.from(selectedCheckboxes).map(cb => cb.value);
        return;
    }
    
    // 检查是否为填空题或简答题（text或textarea输入）
    const textInputs = questionItem.querySelectorAll('input[type="text"]');
    const textareaInputs = questionItem.querySelectorAll('textarea');
    
    if (textInputs.length > 0) {
        // 处理多个填空的情况
        const answers = [];
        textInputs.forEach((input, index) => {
            answers[index] = input.value;
        });
        examState.answers[questionNumber] = answers;
    } else if (textareaInputs.length > 0) {
        // 处理简答题
        examState.answers[questionNumber] = textareaInputs[0].value;
    }
}

// 恢复之前的答案 - 由于我们使用静态HTML，此函数暂时不需要
// function restoreAnswer(questionNumber, questionType) {
//     // ... 原函数内容 ...
// }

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
    // 保存当前答案（saveAnswer函数现在会自动检测题目类型）
    saveAnswer(examState.currentQuestion);
    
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
function submitExam() {
    // 收集所有答案
    const finalAnswers = {
        examId: 'exam123', // 模拟考试ID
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
    
    // 模拟网络请求延迟
    setTimeout(() => {
        console.log('提交答案:', finalAnswers);
        
        // 跳转到考试结果页面（这里只是模拟，实际可能需要后端处理）
        alert('答卷提交成功！');
        window.location.href = 'exams.html';
    }, 2000);
}

// 绑定事件
function bindEvents() {
    // 导航按钮事件
    document.getElementById('prev-question')?.addEventListener('click', goToPrevQuestion);
    document.getElementById('next-question')?.addEventListener('click', goToNextQuestion);
    document.getElementById('save-exam')?.addEventListener('click', saveCurrentAnswer);
    document.getElementById('submit-exam')?.addEventListener('click', confirmSubmitExam);
    
    // 题目导航按钮事件
    document.querySelectorAll('.question-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const questionNumber = parseInt(this.getAttribute('data-question'));
            goToQuestion(questionNumber);
        });
    });
    
    // 标记按钮事件
    document.querySelectorAll('.mark-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const questionItem = this.closest('.question-item');
            const questionNumber = parseInt(questionItem.getAttribute('data-question'));
            
            // 切换标记状态
            const currentStatus = examState.questionStatus[questionNumber];
            const newStatus = currentStatus === 'marked' ? 
                (examState.answers[questionNumber] ? 'answered' : 'unanswered') : 
                'marked';
            
            updateQuestionStatus(questionNumber, newStatus);
        });
    });
    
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
                // 切换当前题目标记
                const currentStatus = examState.questionStatus[examState.currentQuestion];
                const newStatus = currentStatus === 'marked' ? 
                    (examState.answers[examState.currentQuestion] ? 'answered' : 'unanswered') : 
                    'marked';
                updateQuestionStatus(examState.currentQuestion, newStatus);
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
    
    // 为所有题目绑定答案变化事件
    bindAnswerEvents();
}

// 页面加载完成后初始化
function initExam() {
    // 初始化题目状态
    initQuestionStatus();
    
    // 开始计时器
    const timerInterval = startExamTimer();
    
    // 绑定事件（包括答案变化事件）
    bindEvents();
    
    // 定期自动保存答案
    setInterval(saveCurrentAnswer, 60000); // 每分钟自动保存
}

// 移除export语句，直接在浏览器环境中初始化
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', initExam);
}