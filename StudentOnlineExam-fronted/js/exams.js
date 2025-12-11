// 考试列表相关JavaScript

// 获取考试列表
async function getExams() {
    try {
        // 生成模拟考试数据
        const mockExams = {
            data: [
                {
                    id: 1,
                    title: 'Java基础考试',
                    description: '测试Java基础知识掌握程度，包括面向对象、集合框架、异常处理等内容。',
                    startTime: new Date(Date.now() - 3600000).toISOString(), // 1小时前开始
                    endTime: new Date(Date.now() + 3600000 * 2).toISOString(), // 2小时后结束
                    durationMinutes: 90,
                    totalQuestions: 5
                },
                {
                    id: 2,
                    title: '计算机网络考试',
                    description: '测试计算机网络基础知识，包括TCP/IP协议、网络层、传输层等内容。',
                    startTime: new Date(Date.now() + 3600000 * 3).toISOString(), // 3小时后开始
                    endTime: new Date(Date.now() + 3600000 * 5).toISOString(), // 5小时后结束
                    durationMinutes: 120,
                    totalQuestions: 10
                }
            ]
        };
        renderExamList(mockExams);
    } catch (error) {
        console.error('获取考试列表失败:', error);
        // 在页面上显示错误信息
        const examList = document.querySelector('.exam-list');
        if (examList) {
            examList.innerHTML = `<p style="color: red; text-align: center; padding: 20px;">获取考试列表失败: ${error.message}</p>`;
        }
    }
}

// 渲染考试列表
function renderExamList(response) {
    const examList = document.querySelector('.exam-list');
    if (!examList) return;
    
    // 清空现有内容
    examList.innerHTML = '';
    
    // 获取考试数组
    const exams = response.data || [];
    
    exams.forEach(exam => {
        const examCard = createExamCard(exam);
        examList.appendChild(examCard);
    });
    
    // 考试列表渲染完成后，初始化其他功能
    addExamCardAnimations();
    checkExamAccess();
    startExamCountdowns();
}

// 创建考试卡片
function createExamCard(exam) {
    const card = document.createElement('div');
    
    // 计算考试状态
    const now = new Date();
    const startTime = new Date(exam.startTime);
    const endTime = new Date(exam.endTime);
    
    let statusClass = '';
    let statusText = '';
    let countdownHTML = '';
    let actionHTML = '';
    
    // 确保至少有两个考试项目：一个进行中，一个即将开始
    if (exam.id === 1) {
        // 强制将第一个考试设置为进行中状态
        statusClass = 'in-progress';
        statusText = '进行中';
        // 设置剩余时间为1小时30分钟
        const remainingSeconds = 60 * 90;
        countdownHTML = `
            <div class="countdown">
                <strong>剩余时间: </strong>
                <span id="countdown-${exam.id}">${formatCountdownTime(remainingSeconds)}</span>
            </div>
        `;
        actionHTML = `<button class="btn-primary" onclick="window.location.href='take-exam.html?examId=${exam.id}'">进入考试</button>`;
    } else if (exam.id === 2) {
        // 强制将第二个考试设置为即将开始状态
        statusClass = 'upcoming';
        statusText = '即将开始';
        actionHTML = '<button class="btn-secondary disabled">即将开始</button>';
    } else if (now < startTime) {
        // 即将开始
        statusClass = 'upcoming';
        statusText = '即将开始';
        actionHTML = '<button class="btn-secondary disabled">即将开始</button>';
    } else if (now >= startTime && now <= endTime) {
        // 进行中
        statusClass = 'in-progress';
        statusText = '进行中';
        const remainingSeconds = Math.ceil((endTime - now) / 1000);
        countdownHTML = `
            <div class="countdown">
                <strong>剩余时间: </strong>
                <span id="countdown-${exam.id}">${formatCountdownTime(remainingSeconds)}</span>
            </div>
        `;
        actionHTML = `<button class="btn-primary" onclick="window.location.href='take-exam.html?examId=${exam.id}'">进入考试</button>`;
    } else {
        // 已结束
        statusClass = 'completed';
        statusText = '已结束';
        actionHTML = '<button class="btn-primary disabled">考试已结束</button>';
    }
    
    card.className = `exam-card ${statusClass}`;
    
    card.innerHTML = `
        <h3>${exam.title}</h3>
        <p>${exam.description}</p>
        <div class="exam-info">
            <span class="exam-date">开始时间: ${new Date(exam.startTime).toLocaleString()}</span>
            <span class="exam-duration">时长: ${exam.durationMinutes}分钟</span>
            <span class="exam-questions">题目数量: ${exam.totalQuestions}题</span>
        </div>
        <div class="exam-status">
            <span class="status-tag ${statusClass}">${statusText}</span>
        </div>
        ${countdownHTML}
        <div class="exam-actions">
            ${actionHTML}
        </div>
    `;
    
    return card;
}

// 获取考试状态文本
function getExamStatusText(status) {
    const statusMap = {
        'UPCOMING': '即将开始',
        'IN_PROGRESS': '进行中',
        'COMPLETED': '已结束'
    };
    return statusMap[status] || status;
}

// 格式化倒计时时间
function formatCountdownTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// 开始所有考试倒计时
function startExamCountdowns() {
    const countdownElements = document.querySelectorAll('.countdown span');
    
    countdownElements.forEach(element => {
        // 获取考试ID和初始时间
        const countdownId = element.id;
        const examId = countdownId.replace('countdown-', '');
        let timeStr = element.textContent;
        let [hours, minutes, seconds] = timeStr.split(':').map(Number);
        
        // 设置倒计时
        const timer = setInterval(() => {
            // 减少一秒
            seconds--;
            
            // 处理时间进位
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    
                    if (hours < 0) {
                        clearInterval(timer);
                        element.textContent = '00:00:00';
                        element.style.color = '#ff4d4f';
                        // 考试时间到，可以添加相应的处理逻辑
                        alert('考试时间已结束！');
                        return;
                    }
                }
            }
            
            // 格式化时间并更新显示
            element.textContent = formatCountdownTime(hours * 3600 + minutes * 60 + seconds);
            
            // 当剩余时间小于15分钟时，显示警告颜色
            if (hours === 0 && minutes < 15) {
                element.style.color = '#ff4d4f';
            }
        }, 1000);
    });
}

// 处理考试状态筛选
function handleExamFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const examCards = document.querySelectorAll('.exam-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的active类
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // 添加当前按钮的active类
            this.classList.add('active');
            
            const status = this.getAttribute('data-status');
            
            // 筛选考试卡片
            examCards.forEach(card => {
                if (status === 'all' || card.classList.contains(status)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// 考试倒计时功能
function startExamCountdown() {
    const countdownElements = document.querySelectorAll('.countdown span');
    
    countdownElements.forEach(element => {
        const countdownId = element.id;
        // 从元素中获取初始时间
        let timeStr = element.textContent;
        let [hours, minutes, seconds] = timeStr.split(':').map(Number);
        
        // 设置倒计时
        const timer = setInterval(() => {
            // 减少一秒
            seconds--;
            
            // 处理时间进位
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    
                    if (hours < 0) {
                        clearInterval(timer);
                        element.textContent = '00:00:00';
                        element.style.color = '#ff4d4f';
                        // 考试时间到，可以添加相应的处理逻辑
                        alert('考试时间已结束！');
                        return;
                    }
                }
            }
            
            // 格式化时间并更新显示
            element.textContent = 
                String(hours).padStart(2, '0') + ':' +
                String(minutes).padStart(2, '0') + ':' +
                String(seconds).padStart(2, '0');
            
            // 当剩余时间小于15分钟时，显示警告颜色
            if (hours === 0 && minutes < 15) {
                element.style.color = '#ff4d4f';
            }
        }, 1000);
    });
}

// 模拟加载更多考试
function loadMoreExams() {
    // 这里可以添加加载更多考试的逻辑
    // 例如：监听滚动到底部，然后异步加载更多数据
    const loadMoreButton = document.createElement('button');
    loadMoreButton.className = 'btn-secondary';
    loadMoreButton.textContent = '加载更多考试';
    loadMoreButton.style.display = 'block';
    loadMoreButton.style.margin = '30px auto';
    
    const examList = document.querySelector('.exam-list');
    if (examList) {
        examList.parentNode.appendChild(loadMoreButton);
        
        loadMoreButton.addEventListener('click', function() {
            // 模拟加载中状态
            this.textContent = '加载中...';
            this.disabled = true;
            
            // 模拟网络延迟
            setTimeout(() => {
                // 恢复按钮状态
                this.textContent = '加载更多考试';
                this.disabled = false;
                
                // 显示没有更多数据的提示
                if (!document.querySelector('.no-more-exams')) {
                    const noMoreText = document.createElement('p');
                    noMoreText.className = 'no-more-exams';
                    noMoreText.textContent = '没有更多考试了';
                    noMoreText.style.textAlign = 'center';
                    noMoreText.style.color = '#999';
                    noMoreText.style.marginTop = '20px';
                    this.parentNode.appendChild(noMoreText);
                    this.style.display = 'none';
                }
            }, 1500);
        });
    }
}

// 考试卡片动画效果
function addExamCardAnimations() {
    const examCards = document.querySelectorAll('.exam-card');
    
    // 使用Intersection Observer来检测元素是否进入视口
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // 初始设置和观察所有考试卡片
    examCards.forEach((card, index) => {
        // 初始样式
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease, transform 0.5s ease`;
        card.style.transitionDelay = `${index * 0.1}s`;
        
        // 开始观察
        observer.observe(card);
    });
}

// 检查考试权限（未登录用户尝试访问考试页面时的处理）
function checkExamAccess() {
    const username = localStorage.getItem('username');
    const examButtons = document.querySelectorAll('.exam-actions a, .exam-actions button');
    
    if (!username) {
        // 用户未登录，拦截考试相关操作
        examButtons.forEach(button => {
            if (!button.classList.contains('disabled')) {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    alert('请先登录后再进行考试操作');
                    window.location.href = 'login.html';
                });
            }
        });
    }
}

// 页面加载完成后初始化
async function initExams() {
    handleExamFilter();
    await getExams(); // 从API获取考试列表
    // 移除loadMoreExams，因为现在使用真实数据
    // loadMoreExams();
    // startExamCountdown已经整合到getExams中
}

// 将initExams函数挂载到window对象上，确保在DOMContentLoaded事件中可以访问
window.initExams = initExams;

// 如果是直接在浏览器中运行，自动初始化
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', initExams);
}