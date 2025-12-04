// 个人中心页面JavaScript功能

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 检查登录状态
    checkLoginStatus();
    handleLogout();
    
    // 如果用户未登录，重定向到登录页面
    if (!localStorage.getItem('username')) {
        alert('请先登录');
        window.location.href = 'login.html';
        return;
    }
    
    // 初始化标签页切换
    initTabs();
    
    // 初始化表单事件
    initFormEvents();
    
    // 获取用户信息
    getUserInfo();
    
    // 获取考试记录
    loadExamResults();
});

// 初始化标签页切换
function initTabs() {
    const tabLinks = document.querySelectorAll('.profile-nav a');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有标签的active状态
            tabLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // 为当前点击的标签添加active状态
            this.classList.add('active');
            
            // 显示对应的内容
            const tabId = this.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// 初始化表单事件
function initFormEvents() {
    // 编辑资料表单
    const editProfileForm = document.getElementById('edit-profile-form');
    if (editProfileForm) {
        editProfileForm.addEventListener('submit', handleEditProfile);
    }
    
    // 取消编辑按钮
    const cancelEditBtn = document.getElementById('cancel-edit-btn');
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', function() {
            // 切换回基本信息标签页
            document.querySelector('.profile-nav a[data-tab="info"]').click();
            // 重新加载用户信息
            getUserInfo();
        });
    }
    
    // 修改密码表单
    const changePasswordForm = document.getElementById('change-password-form');
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', handleChangePassword);
    }
    
    // 取消修改密码按钮
    const cancelPasswordBtn = document.getElementById('cancel-password-btn');
    if (cancelPasswordBtn) {
        cancelPasswordBtn.addEventListener('click', function() {
            // 清空表单
            changePasswordForm.reset();
        });
    }
}

// 获取用户信息
function getUserInfo() {
    fetch('/api/auth/current')
        .then(response => response.json())
        .then(data => {
            if (data.code === 200 && data.data) {
                const user = data.data;
                
                // 填充基本信息标签页
                document.getElementById('info-username').textContent = user.username || '';
                document.getElementById('info-student-id').textContent = user.studentId || '';
                document.getElementById('info-email').textContent = user.email || '';
                
                // 格式化创建时间
                if (user.createdAt) {
                    const createdAt = new Date(user.createdAt);
                    document.getElementById('info-created-at').textContent = formatDate(createdAt);
                }
                
                // 填充编辑表单
                document.getElementById('edit-username').value = user.username || '';
                document.getElementById('edit-student-id').value = user.studentId || '';
                document.getElementById('edit-email').value = user.email || '';
            } else {
                showToast('获取用户信息失败：' + data.message, 'error');
                localStorage.removeItem('username');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1000);
            }
        })
        .catch(error => {
            console.error('获取用户信息失败:', error);
            showToast('获取用户信息失败，请稍后再试', 'error');
        });
}

// 处理编辑个人资料
function handleEditProfile(e) {
    e.preventDefault();
    
    const email = document.getElementById('edit-email').value.trim();
    
    // 验证邮箱
    if (!validateEmail(email)) {
        showToast('请输入有效的邮箱地址', 'error');
        return;
    }
    
    const userData = {
        email: email
    };
    
    fetch('/api/auth/update', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.code === 200) {
            showToast('个人资料更新成功', 'success');
            // 切换回基本信息标签页
            document.querySelector('.profile-nav a[data-tab="info"]').click();
            // 重新加载用户信息
            getUserInfo();
        } else {
            showToast('更新失败：' + data.message, 'error');
        }
    })
    .catch(error => {
        console.error('更新个人资料失败:', error);
        showToast('更新失败，请稍后再试', 'error');
    });
}

// 处理修改密码
function handleChangePassword(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    // 验证密码
    if (!validatePassword(newPassword)) {
        showToast('新密码长度至少为6位', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showToast('两次输入的新密码不一致', 'error');
        return;
    }
    
    const passwordData = {
        currentPassword: currentPassword,
        newPassword: newPassword
    };
    
    fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(passwordData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.code === 200) {
            showToast('密码修改成功', 'success');
            // 清空表单
            document.getElementById('change-password-form').reset();
        } else {
            showToast('修改失败：' + data.message, 'error');
        }
    })
    .catch(error => {
        console.error('修改密码失败:', error);
        showToast('修改失败，请稍后再试', 'error');
    });
}

// 加载考试记录
function loadExamResults() {
    const examResultsList = document.getElementById('exam-results-list');
    
    fetch('/api/exam-results/user')
        .then(response => response.json())
        .then(data => {
            if (data.code === 200 && Array.isArray(data.data)) {
                const results = data.data;
                
                if (results.length === 0) {
                    examResultsList.innerHTML = '<div class="empty-message">暂无考试记录</div>';
                    return;
                }
                
                // 清空列表
                examResultsList.innerHTML = '';
                
                // 渲染考试记录
                results.forEach(result => {
                    const listItem = document.createElement('li');
                    listItem.className = 'exam-result-item';
                    
                    // 格式化时间
                    const startTime = result.startTime ? formatDateTime(new Date(result.startTime)) : '未开始';
                    const submitTime = result.submitTime ? formatDateTime(new Date(result.submitTime)) : '未提交';
                    
                    // 获取考试状态文本
                    let statusText = getStatusText(result.status);
                    
                    listItem.innerHTML = `
                        <div class="exam-result-header">
                            <div class="exam-name">${result.exam?.title || '未知考试'}</div>
                            <div class="exam-score">${result.status === 'COMPLETED' ? result.score + '分' : statusText}</div>
                        </div>
                        <div class="exam-result-info">
                            <div>开始时间: ${startTime}</div>
                            <div>提交时间: ${submitTime}</div>
                        </div>
                    `;
                    
                    examResultsList.appendChild(listItem);
                });
            } else {
                examResultsList.innerHTML = '<div class="empty-message">加载考试记录失败</div>';
                showToast('获取考试记录失败：' + data.message, 'error');
            }
        })
        .catch(error => {
            console.error('加载考试记录失败:', error);
            examResultsList.innerHTML = '<div class="empty-message">加载考试记录失败</div>';
            showToast('加载考试记录失败，请稍后再试', 'error');
        });
}

// 获取考试状态文本
function getStatusText(status) {
    const statusMap = {
        'NOT_STARTED': '未开始',
        'IN_PROGRESS': '进行中',
        'COMPLETED': '已完成',
        'TIME_OUT': '已超时'
    };
    return statusMap[status] || status;
}

// 格式化日期
function formatDate(date) {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 格式化日期时间
function formatDateTime(date) {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}