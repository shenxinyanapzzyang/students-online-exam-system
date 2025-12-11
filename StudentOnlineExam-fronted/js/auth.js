// 认证相关JavaScript
// 移除ES模块语法，改为普通JavaScript语法

// 处理登录表单提交
function handleLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const username = document.getElementById('login-username').value.trim();
            const password = document.getElementById('login-password').value;
            const remember = document.querySelector('input[name="remember"]').checked;
            
            // 简单验证
            if (!username || !password) {
                showToast('请填写用户名和密码', 'error');
                return;
            }
            
            try {
                // 调用后端登录API
                const loginData = {
                    username: username,
                    password: password
                };
                
                // 使用apiRequest函数发送登录请求
                const response = await apiRequest('/auth/login', 'POST', loginData);
                
                if (response.success) {
                    localStorage.setItem('username', username);
                    // 后端使用session管理，这里可以存储token或其他标识
                    localStorage.setItem('token', 'auth-token-' + Date.now());
                    
                    // 存储用户角色信息
                    if (response.data && response.data.role) {
                        localStorage.setItem('userRole', response.data.role);
                        sessionStorage.setItem('user', JSON.stringify(response.data));
                    }
                    
                    if (remember) {
                        localStorage.setItem('rememberMe', 'true');
                        localStorage.setItem('savedUsername', username);
                    } else {
                        localStorage.removeItem('savedUsername');
                    }
                    
                    // 将用户信息存储到sessionStorage
                    sessionStorage.setItem('user', JSON.stringify(response.data));
                    localStorage.setItem('username', response.data.username);
                    localStorage.setItem('token', 'auth-token-' + Date.now());
                    
                    showToast('登录成功', 'success');
                    
                    // 根据用户角色跳转到不同页面
                    setTimeout(() => {
                        const userRole = response.data && response.data.role;
                        if (userRole === 'TEACHER') {
                            window.location.href = 'teacher-dashboard.html';
                        } else {
                            window.location.href = 'exams.html';
                        }
                    }, 1500);
                } else {
                    showToast(response.message || '登录失败', 'error');
                }
            } catch (error) {
                console.error('登录失败:', error);
                showToast('登录失败，请稍后重试', 'error');
            }
        });
    }
}

// 处理注册表单提交
function handleRegisterForm() {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const username = document.getElementById('reg-username').value.trim();
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('reg-confirm-password').value;
            const email = document.getElementById('reg-email').value.trim();
            const studentId = document.getElementById('reg-student-id').value.trim();
            
            // 验证
            if (!username) {
                showToast('请设置用户名', 'error');
                return;
            }
            
            if (username.length < 3 || username.length > 20) {
                showToast('用户名长度应在3-20个字符之间', 'error');
                return;
            }
            
            if (!validatePassword(password)) {
                showToast('密码长度不能少于6位', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showToast('两次输入的密码不一致', 'error');
                return;
            }
            
            if (!validateEmail(email)) {
                showToast('请输入有效的邮箱地址', 'error');
                return;
            }
            
            // 获取角色选择
            const role = document.getElementById('reg-role').value;
            
            // 根据角色验证不同的标识符字段
            if (role === 'STUDENT') {
                if (!studentId) {
                    showToast('请输入学号', 'error');
                    return;
                }
            } else {
                // 教师角色验证工号
                const teacherId = document.getElementById('reg-teacher-id').value;
                if (!teacherId) {
                    showToast('请输入工号', 'error');
                    return;
                }
            }
            
            try {
                // 获取工号
                const teacherId = document.getElementById('reg-teacher-id').value;
                
                // 调用后端注册API
                const registerData = {
                    username: username,
                    password: password,
                    confirmPassword: confirmPassword,
                    email: email,
                    studentId: role === 'STUDENT' ? studentId : '',
                    teacherId: role === 'TEACHER' ? teacherId : '',
                    role: role
                };
                
                // 使用apiRequest函数发送注册请求
                const response = await apiRequest('/auth/register', 'POST', registerData);
                
                if (response.success) {
                    showToast('注册成功，即将跳转到登录页面', 'success');
                    
                    // 延迟跳转
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 2000);
                } else {
                    showToast(response.message || '注册失败', 'error');
                }
            } catch (error) {
                console.error('注册失败:', error);
                showToast('注册失败，请稍后重试', 'error');
            }
        });
    }
}

// 密码强度检测
function checkPasswordStrength() {
    const passwordInput = document.getElementById('reg-password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            
            // 检测密码强度
            if (password.length >= 6) strength++;
            if (password.length >= 8) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[0-9]/.test(password)) strength++;
            if (/[^A-Za-z0-9]/.test(password)) strength++;
            
            // 显示密码强度提示
            let strengthText = '';
            let strengthColor = '';
            
            switch(strength) {
                case 0:
                case 1:
                    strengthText = '弱';
                    strengthColor = '#ff4d4f';
                    break;
                case 2:
                case 3:
                    strengthText = '中';
                    strengthColor = '#faad14';
                    break;
                case 4:
                case 5:
                    strengthText = '强';
                    strengthColor = '#52c41a';
                    break;
            }
            
            // 查找或创建密码强度元素
            let strengthElement = document.getElementById('password-strength');
            if (!strengthElement && password) {
                strengthElement = document.createElement('div');
                strengthElement.id = 'password-strength';
                strengthElement.style.fontSize = '14px';
                strengthElement.style.marginTop = '5px';
                this.parentNode.appendChild(strengthElement);
            }
            
            if (strengthElement) {
                strengthElement.textContent = `密码强度: ${strengthText}`;
                strengthElement.style.color = strengthColor;
                
                if (!password) {
                    strengthElement.style.display = 'none';
                } else {
                    strengthElement.style.display = 'block';
                }
            }
        });
    }
}

// 记住用户名功能
function rememberUsername() {
    const usernameInput = document.getElementById('login-username');
    const rememberCheckbox = document.querySelector('input[name="remember"]');
    
    if (usernameInput) {
        // 页面加载时检查是否有保存的用户名
        const savedUsername = localStorage.getItem('savedUsername');
        if (savedUsername) {
            usernameInput.value = savedUsername;
            if (rememberCheckbox) {
                rememberCheckbox.checked = true;
            }
        }
        
        // 监听登录表单提交，保存用户名
        const loginForm = document.getElementById('login-form');
        if (loginForm && rememberCheckbox) {
            loginForm.addEventListener('submit', function() {
                if (rememberCheckbox.checked) {
                    localStorage.setItem('savedUsername', usernameInput.value.trim());
                } else {
                    localStorage.removeItem('savedUsername');
                }
            });
        }
    }
}

// 处理忘记密码功能
function handleForgotPassword() {
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            // 这里可以添加忘记密码的逻辑
            // 由于我们没有创建专门的忘记密码页面，这里只显示一个提示
            showToast('忘记密码功能暂未实现，请联系管理员', 'info');
        });
    }
}

// 处理角色选择逻辑
function handleRoleSelection() {
    const roleSelect = document.getElementById('reg-role');
    
    if (roleSelect) {
        // 初始化时根据默认角色设置字段状态
        updateIdentifierField(roleSelect.value);
        
        // 监听角色选择变化
        roleSelect.addEventListener('change', function() {
            updateIdentifierField(this.value);
        });
    }
}

// 更新标识符字段状态（学号/工号）
function updateIdentifierField(role) {
    const studentIdGroup = document.getElementById('student-id-group');
    const studentIdInput = document.getElementById('reg-student-id');
    const teacherIdGroup = document.getElementById('teacher-id-group');
    const teacherIdInput = document.getElementById('reg-teacher-id');
    
    if (role === 'STUDENT') {
        // 学生角色显示学号字段并设为必填，隐藏工号字段
        studentIdGroup.style.display = 'block';
        studentIdInput.required = true;
        teacherIdGroup.style.display = 'none';
        teacherIdInput.required = false;
        teacherIdInput.value = '';
    } else {
        // 教师角色显示工号字段并设为必填，隐藏学号字段
        studentIdGroup.style.display = 'none';
        studentIdInput.required = false;
        studentIdInput.value = '';
        teacherIdGroup.style.display = 'block';
        teacherIdInput.required = true;
    }
}

// 页面加载完成后初始化
function initAuth() {
    handleLoginForm();
    handleRegisterForm();
    checkPasswordStrength();
    rememberUsername();
    handleForgotPassword();
    handleRoleSelection();
}

// 如果是直接在浏览器中运行，自动初始化
window.addEventListener('DOMContentLoaded', initAuth);