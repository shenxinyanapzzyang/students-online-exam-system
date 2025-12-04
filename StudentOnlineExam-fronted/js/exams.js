// 考试列表相关JavaScript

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
function initExams() {
    handleExamFilter();
    startExamCountdown();
    loadMoreExams();
    addExamCardAnimations();
    checkExamAccess();
}

// 导出函数
export { initExams };

// 如果是直接在浏览器中运行，自动初始化
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', initExams);
}