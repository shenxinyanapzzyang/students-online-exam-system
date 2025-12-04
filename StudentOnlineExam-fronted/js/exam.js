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

// 生成题目导航
function generateQuestionNavigation() {
    const navigationContainer = document.getElementById('question-navigation');
    if (!navigationContainer) return;
    
    // 清空现有内容
    navigationContainer.innerHTML = '';
    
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
        
        navigationContainer.appendChild(questionButton);
    }
}

// 前往指定题目
function goToQuestion(questionNumber) {
    // 更新当前题目
    examState.currentQuestion = questionNumber;
    
    // 更新UI高亮当前题目按钮
    document.querySelectorAll('.question-btn').forEach(btn => {
        btn.classList.remove('current');
        const btnNumber = parseInt(btn.getAttribute('data-question'));
        if (btnNumber === questionNumber) {
            btn.classList.add('current');
        }
    });
    
    // 这里实际应用中需要加载对应的题目内容
    // 由于是演示，我们只更新题目标题和模拟内容切换
    const questionTitle = document.getElementById('question-title');
    const questionContent = document.getElementById('question-content');
    
    if (questionTitle && questionContent) {
        questionTitle.textContent = `问题 ${questionNumber}`;
        
        // 模拟题目切换效果
        questionContent.style.opacity = '0';
        questionContent.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            // 根据题目编号模拟不同类型的题目
            const questionType = (questionNumber % 5) + 1; // 1-单选, 2-多选, 3-判断, 4-填空, 5-简答
            
            switch(questionType) {
                case 1:
                    questionContent.innerHTML = `
                        <p>以下哪个选项不是JavaScript的基本数据类型？</p>
                        <div class="answer-options">
                            <label><input type="radio" name="q${questionNumber}" value="A"> A. String</label>
                            <label><input type="radio" name="q${questionNumber}" value="B"> B. Number</label>
                            <label><input type="radio" name="q${questionNumber}" value="C"> C. Array</label>
                            <label><input type="radio" name="q${questionNumber}" value="D"> D. Boolean</label>
                        </div>
                    `;
                    break;
                case 2:
                    questionContent.innerHTML = `
                        <p>以下哪些是CSS盒模型的组成部分？（多选）</p>
                        <div class="answer-options">
                            <label><input type="checkbox" name="q${questionNumber}" value="A"> A. Margin</label>
                            <label><input type="checkbox" name="q${questionNumber}" value="B"> B. Padding</label>
                            <label><input type="checkbox" name="q${questionNumber}" value="C"> C. Border</label>
                            <label><input type="checkbox" name="q${questionNumber}" value="D"> D. Content</label>
                        </div>
                    `;
                    break;
                case 3:
                    questionContent.innerHTML = `
                        <p>HTML5是HTML的最新版本，且完全向后兼容。</p>
                        <div class="answer-options">
                            <label><input type="radio" name="q${questionNumber}" value="true"> 正确</label>
                            <label><input type="radio" name="q${questionNumber}" value="false"> 错误</label>
                        </div>
                    `;
                    break;
                case 4:
                    questionContent.innerHTML = `
                        <p>React中用于管理组件内部状态的钩子函数是 __________</p>
                        <div class="answer-options">
                            <input type="text" id="q${questionNumber}" class="fill-answer">
                        </div>
                    `;
                    break;
                case 5:
                    questionContent.innerHTML = `
                        <p>请简要描述HTTP和HTTPS的主要区别。</p>
                        <div class="answer-options">
                            <textarea id="q${questionNumber}" class="essay-answer" rows="6"></textarea>
                        </div>
                    `;
                    break;
            }
            
            // 恢复可见性
            questionContent.style.opacity = '1';
            
            // 绑定答案变化事件
            bindAnswerEvents(questionNumber, questionType);
            
            // 恢复之前的答案
            restoreAnswer(questionNumber, questionType);
        }, 300);
    }
    
    // 更新上一题/下一题按钮状态
    updateNavigationButtons();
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
    // 获取当前题目类型
    const questionType = (examState.currentQuestion % 5) + 1;
    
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
    document.getElementById('mark-question')?.addEventListener('click', toggleMarkQuestion);
    document.getElementById('save-answer')?.addEventListener('click', saveCurrentAnswer);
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
function initExam() {
    // 初始化题目状态
    initQuestionStatus();
    
    // 生成题目导航
    generateQuestionNavigation();
    
    // 开始计时器
    const timerInterval = startExamTimer();
    
    // 进入第一题
    goToQuestion(1);
    
    // 绑定事件
    bindEvents();
    
    // 定期自动保存答案
    setInterval(saveCurrentAnswer, 60000); // 每分钟自动保存
}

// 导出函数
export { initExam };

// 如果是直接在浏览器中运行，自动初始化
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', initExam);
}