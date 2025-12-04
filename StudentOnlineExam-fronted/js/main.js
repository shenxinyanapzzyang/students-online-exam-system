// 主JavaScript文件，处理通用功能

// 检查用户登录状态
function checkLoginStatus() {
    const username = localStorage.getItem('username');
    const userInfo = document.getElementById('user-info');
    const usernameElement = document.getElementById('username');
    const loginLink = document.getElementById('login-link');
    const navLinks = document.querySelector('.nav-links');
    
    if (username) {
        // 用户已登录
        if (userInfo) {
            userInfo.style.display = 'flex';
        }
        if (usernameElement) {
            usernameElement.textContent = username;
        }
        if (loginLink) {
            loginLink.textContent = '个人中心';
            loginLink.href = 'profile.html';
        }
    } else {
        // 用户未登录
        if (userInfo) {
            userInfo.style.display = 'none';
        }
    }
}

// 处理登出功能
function handleLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('username');
            localStorage.removeItem('token');
            alert('已成功登出');
            window.location.href = 'index.html';
        });
    }
}

// 导航栏滚动效果
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                navbar.style.padding = '0';
            } else {
                navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                navbar.style.padding = '';
            }
        });
    }
}

// 平滑滚动
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 表单验证辅助函数
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function showToast(message, type = 'info') {
    // 创建toast元素
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // 添加样式
    toast.style.position = 'fixed';
    toast.style.top = '80px';
    toast.style.right = '20px';
    toast.style.padding = '15px 20px';
    toast.style.borderRadius = '4px';
    toast.style.color = '#fff';
    toast.style.fontWeight = '500';
    toast.style.zIndex = '9999';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    
    // 根据类型设置背景色
    if (type === 'success') {
        toast.style.backgroundColor = '#52c41a';
    } else if (type === 'error') {
        toast.style.backgroundColor = '#ff4d4f';
    } else if (type === 'warning') {
        toast.style.backgroundColor = '#faad14';
    } else {
        toast.style.backgroundColor = '#1890ff';
    }
    
    // 添加到body
    document.body.appendChild(toast);
    
    // 显示toast
    setTimeout(() => {
        toast.style.opacity = '1';
    }, 100);
    
    // 3秒后隐藏并移除
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// 页面加载完成后执行初始化
function init() {
    checkLoginStatus();
    handleLogout();
    handleNavbarScroll();
    smoothScroll();
    
    // 防止页面刷新时丢失表单数据的提示
    window.addEventListener('beforeunload', function(e) {
        // 检查是否有未提交的表单
        const forms = document.querySelectorAll('form');
        let hasUnsavedChanges = false;
        
        forms.forEach(form => {
            if (form.classList.contains('exam-form') || form.classList.contains('contact-form')) {
                hasUnsavedChanges = true;
            }
        });
        
        if (hasUnsavedChanges) {
            e.preventDefault();
            e.returnValue = '';
        }
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);

// 导出函数供其他模块使用
export { 
    checkLoginStatus, 
    handleLogout, 
    validateEmail, 
    validatePassword, 
    showToast 
};