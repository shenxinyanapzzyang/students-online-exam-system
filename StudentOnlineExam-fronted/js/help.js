// 帮助中心相关JavaScript

// 处理左侧导航菜单交互
function handleNavigationMenu() {
    const navItems = document.querySelectorAll('.help-nav-item');
    const contentSections = document.querySelectorAll('.help-content-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // 移除所有导航项的active类
            navItems.forEach(nav => {
                nav.classList.remove('active');
            });
            
            // 添加当前导航项的active类
            this.classList.add('active');
            
            // 获取内容ID
            const contentId = this.getAttribute('data-target');
            
            // 隐藏所有内容区域
            contentSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // 显示目标内容区域
            const targetSection = document.getElementById(contentId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // 添加过渡动画
                targetSection.style.opacity = '0';
                targetSection.style.transform = 'translateY(20px)';
                targetSection.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                
                setTimeout(() => {
                    targetSection.style.opacity = '1';
                    targetSection.style.transform = 'translateY(0)';
                }, 10);
            }
        });
    });
}

// 处理FAQ折叠面板
function handleFAQAccordions() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        
        question.addEventListener('click', function() {
            // 切换当前项
            answer.style.maxHeight = answer.style.maxHeight ? null : answer.scrollHeight + 'px';
            icon.textContent = answer.style.maxHeight ? '−' : '+';
            icon.style.transform = answer.style.maxHeight ? 'rotate(0deg)' : 'rotate(45deg)';
            
            // 关闭其他项
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherIcon = otherItem.querySelector('.faq-icon');
                    otherAnswer.style.maxHeight = null;
                    otherIcon.textContent = '+';
                    otherIcon.style.transform = 'rotate(45deg)';
                }
            });
        });
    });
}

// 处理搜索功能
function handleSearch() {
    const searchInput = document.getElementById('help-search');
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            faqItems.forEach(item => {
                const questionText = item.querySelector('.faq-question').textContent.toLowerCase();
                const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
}

// 表单提交处理
function handleContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 表单验证
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            
            if (!name || !email || !subject || !message) {
                alert('请填写所有必填字段');
                return;
            }
            
            // 模拟表单提交
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.disabled = true;
            submitButton.textContent = '提交中...';
            
            // 模拟提交延迟
            setTimeout(() => {
                // 重置表单
                contactForm.reset();
                
                // 恢复按钮状态
                submitButton.disabled = false;
                submitButton.textContent = originalText;
                
                // 显示成功消息
                alert('感谢您的反馈！我们会尽快与您联系。');
            }, 2000);
        });
    }
}

// 添加滚动到顶部按钮
function addScrollToTopButton() {
    const scrollTopButton = document.createElement('button');
    scrollTopButton.className = 'scroll-top-btn';
    scrollTopButton.textContent = '↑';
    scrollTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: #1890ff;
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
        z-index: 9999;
    `;
    
    document.body.appendChild(scrollTopButton);
    
    // 滚动监听
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopButton.style.opacity = '1';
            scrollTopButton.style.visibility = 'visible';
        } else {
            scrollTopButton.style.opacity = '0';
            scrollTopButton.style.visibility = 'hidden';
        }
    });
    
    // 点击事件
    scrollTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 复制代码片段功能
function handleCodeSnippets() {
    const codeBlocks = document.querySelectorAll('.code-block');
    
    codeBlocks.forEach(block => {
        const code = block.textContent.trim();
        const copyButton = document.createElement('button');
        copyButton.className = 'copy-btn';
        copyButton.textContent = '复制';
        copyButton.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            padding: 4px 12px;
            background-color: #f0f0f0;
            border: 1px solid #d9d9d9;
            border-radius: 4px;
            font-size: 12px;
            cursor: pointer;
        `;
        
        block.style.position = 'relative';
        block.appendChild(copyButton);
        
        copyButton.addEventListener('click', function() {
            // 创建临时文本区域复制代码
            const textArea = document.createElement('textarea');
            textArea.value = code;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            // 更改按钮文本提示复制成功
            this.textContent = '已复制';
            this.style.backgroundColor = '#52c41a';
            this.style.color = 'white';
            this.style.borderColor = '#52c41a';
            
            setTimeout(() => {
                this.textContent = '复制';
                this.style.backgroundColor = '#f0f0f0';
                this.style.color = 'inherit';
                this.style.borderColor = '#d9d9d9';
            }, 2000);
        });
    });
}

// 页面加载完成后初始化
function initHelp() {
    handleNavigationMenu();
    handleFAQAccordions();
    handleSearch();
    handleContactForm();
    addScrollToTopButton();
    handleCodeSnippets();
    
    // 默认显示第一个帮助内容
    const firstNavItem = document.querySelector('.help-nav-item');
    if (firstNavItem) {
        firstNavItem.click();
    }
}

// 导出函数
export { initHelp };

// 如果是直接在浏览器中运行，自动初始化
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', initHelp);
}