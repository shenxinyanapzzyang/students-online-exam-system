// 主JavaScript文件，处理通用功能

// API基础URL
const API_BASE_URL = 'http://localhost:8080/api'

// 通用API调用函数
async function apiRequest(endpoint, method = 'GET', data = null) {
    const url = `${API_BASE_URL}${endpoint}`;
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        credentials: 'include' // 允许跨域请求时传递cookie
    };
    
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `请求失败: ${response.status}`);
        }
        
        // 对于204 No Content响应，返回null
        if (response.status === 204) {
            return null;
        }
        
        return await response.json();
    } catch (error) {
        console.error('API请求错误:', error);
        showToast(`API请求失败: ${error.message}`, 'error');
        throw error;
    }
}

// 检查用户登录状态
function checkLoginStatus() {
    const username = localStorage.getItem('username');
    const userRole = localStorage.getItem('userRole');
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
        
        // 根据用户角色显示不同的导航链接
        if (userRole === 'TEACHER') {
            // 教师角色，添加教师管理后台链接
            const teacherLink = document.getElementById('teacher-dashboard-link');
            if (!teacherLink) {
                const li = document.createElement('li');
                li.innerHTML = '<a href="teacher-dashboard.html" id="teacher-dashboard-link">教师管理</a>';
                navLinks.appendChild(li);
            }
        }
    } else {
        // 用户未登录
        if (userInfo) {
            userInfo.style.display = 'none';
        }
        if (loginLink) {
            loginLink.textContent = '登录';
            loginLink.href = 'login.html';
        }
        
        // 移除教师管理链接
        const teacherLink = document.getElementById('teacher-dashboard-link');
        if (teacherLink) {
            teacherLink.parentElement.remove();
        }
    }
}

// 处理登出功能
function handleLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            // 清除所有用户相关信息
            localStorage.removeItem('username');
            localStorage.removeItem('token');
            localStorage.removeItem('userRole');
            localStorage.removeItem('rememberMe');
            localStorage.removeItem('savedUsername');
            sessionStorage.removeItem('user');
            
            // 刷新页面，重新加载导航栏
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

// 移除ES模块export语法，使函数在全局作用域可用