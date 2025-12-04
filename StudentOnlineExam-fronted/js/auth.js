// 认证相关JavaScript
import { validateEmail, validatePassword, showToast } from './main.js';

// 处理登录表单提交
function handleLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('login-username').value.trim();
            const password = document.getElementById('login-password').value;
            const remember = document.querySelector('input[name="remember"]').checked;
            
            // 简单验证
            if (!username || !password) {
                showToast('请填写用户名和密码', 'error');
                return;
            }
            
            // 模拟登录验证（实际项目中应该发送请求到服务器）
            // 这里为了演示，使用简单的条件判断
            if (username === 'admin' && password === 'admin123') {
                // 保存用户信息
                localStorage.setItem('username', username);
                localStorage.setItem('token', 'mock-token-' + Date.now());
                
                if (remember) {
                    // 如果选择记住我，可以设置更长的过期时间
                    localStorage.setItem('rememberMe', 'true');
                }
                
                showToast('登录成功', 'success');
                
                // 延迟跳转，让用户看到成功提示
                setTimeout(() => {
                    window.location.href = 'exams.html';
                }, 1500);
            } else {
                // 模拟其他可以登录的用户
                if (username && password) {
                    localStorage.setItem('username', username);
                    localStorage.setItem('token', 'mock-token-' + Date.now());
                    showToast('登录成功', 'success');
                    setTimeout(() => {
                        window.location.href = 'exams.html';
                    }, 1500);
                } else {
                    showToast('用户名或密码错误', 'error');
                }
            }
        });
    }
}

// 处理注册表单提交
function handleRegisterForm() {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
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
            
            if (!studentId) {
                showToast('请输入学号', 'error');
                return;
            }
            
            // 模拟注册（实际项目中应该发送请求到服务器）
            // 这里只是简单地保存到localStorage
            const userData = {
                username: username,
                email: email,
                studentId: studentId,
                registerTime: new Date().toISOString()
            };
            
            // 保存用户数据
            localStorage.setItem('userData', JSON.stringify(userData));
            localStorage.setItem('username', username);
            
            showToast('注册成功，即将跳转到登录页面', 'success');
            
            // 延迟跳转
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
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

// 页面加载完成后初始化
function initAuth() {
    handleLoginForm();
    handleRegisterForm();
    checkPasswordStrength();
    rememberUsername();
    handleForgotPassword();
}

// 导出函数
export { initAuth };

// 如果是直接在浏览器中运行，自动初始化
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', initAuth);
}