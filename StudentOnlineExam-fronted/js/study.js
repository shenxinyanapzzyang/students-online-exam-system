// 学习资源相关JavaScript

// 从API获取学习资料
async function fetchMaterials() {
    try {
        const response = await apiRequest('/materials');
        renderMaterials(response.data || []);
    } catch (error) {
        console.error('获取学习资料失败:', error);
        showToast('获取学习资料失败', 'error');
    }
}

// 渲染学习资料
function renderMaterials(materials) {
    const materialsContainer = document.getElementById('materials-content');
    if (!materialsContainer) return;
    
    // 清空现有内容
    materialsContainer.innerHTML = '';
    
    materials.forEach(material => {
        const materialCard = createMaterialCard(material);
        materialsContainer.appendChild(materialCard);
    });
    
    // 初始化材料下载功能
    handleMaterialDownload();
}

// 创建学习资料卡片
function createMaterialCard(material) {
    const card = document.createElement('div');
    card.className = 'material-card';
    
    card.innerHTML = `
        <h3>${material.title}</h3>
        <p>${material.description}</p>
        <div class="material-info">
            <span class="material-type">${material.type}</span>
            <span class="material-size">${material.fileSize}</span>
        </div>
        <a href="#" class="btn-secondary">下载</a>
    `;
    
    return card;
}

// 处理标签页切换
function handleTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的active类
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // 添加当前按钮的active类
            this.classList.add('active');
            
            const tabId = this.getAttribute('data-tab');
            
            // 隐藏所有内容
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            // 显示当前内容
            const activeContent = document.getElementById(tabId);
            if (activeContent) {
                activeContent.classList.add('active');
                
                // 内容切换时添加动画效果
                activeContent.style.opacity = '0';
                activeContent.style.transform = 'translateY(20px)';
                activeContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                
                setTimeout(() => {
                    activeContent.style.opacity = '1';
                    activeContent.style.transform = 'translateY(0)';
                }, 10);
            }
        });
    });
}

// 处理科目筛选
function handleSubjectFilter() {
    const subjectButtons = document.querySelectorAll('.subject-btn');
    const categoryCards = document.querySelectorAll('.category-card');
    
    subjectButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的active类
            subjectButtons.forEach(btn => btn.classList.remove('active'));
            // 添加当前按钮的active类
            this.classList.add('active');
            
            // 这里可以根据选择的科目筛选题目类别
            // 由于是演示，这里只添加动画效果
            categoryCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                card.style.transition = `opacity 0.3s ease, transform 0.3s ease`;
                card.style.transitionDelay = `${index * 0.05}s`;
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 150);
            });
        });
    });
}

// 添加卡片悬停效果
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.category-card, .material-card, .practice-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        });
    });
}

// 模拟下载资料功能
function handleMaterialDownload() {
    const downloadButtons = document.querySelectorAll('.material-card a');
    
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const materialTitle = this.closest('.material-card').querySelector('h3').textContent;
            
            // 显示下载中提示
            const originalText = this.textContent;
            this.textContent = '下载中...';
            this.disabled = true;
            
            // 模拟下载延迟
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
                alert(`${materialTitle} 下载成功！`);
            }, 2000);
        });
    });
}

// 开始练习按钮点击处理
function handlePracticeStart() {
    const practiceButtons = document.querySelectorAll('.category-card a, .practice-card a');
    
    practiceButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const username = localStorage.getItem('username');
            if (!username) {
                e.preventDefault();
                alert('请先登录后再进行练习');
                window.location.href = 'login.html';
            } else {
                // 确定题目类型
                let type = 'single'; // 默认单选题
                
                // 检查按钮所在的容器或相关元素来确定题目类型
                const card = this.closest('.category-card, .practice-card');
                const cardId = card.id;
                
                // 根据卡片ID或类名判断题目类型
                if (cardId.includes('multiple') || card.classList.contains('multiple-choice')) {
                    type = 'multiple';
                } else if (cardId.includes('judgment') || card.classList.contains('judgment')) {
                    type = 'judgment';
                } else if (cardId.includes('blank') || card.classList.contains('fill-blank')) {
                    type = 'blank';
                } else if (cardId.includes('essay') || card.classList.contains('essay')) {
                    type = 'essay';
                }
                
                // 如果是通过链接直接跳转，添加参数
                if (this.tagName === 'A' && this.getAttribute('href') === 'practice.html') {
                    e.preventDefault();
                    window.location.href = `practice.html?type=${type}`;
                }
            }
        });
    });
}

// 显示学习进度统计
function showLearningProgress() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        const statsElement = card.querySelector('.category-stats span');
        if (statsElement) {
            const statsText = statsElement.textContent;
            // 提取已练习数量和总数量
            const matches = statsText.match(/已练习: (\d+)\/(\d+)/);
            if (matches && matches.length === 3) {
                const practiced = parseInt(matches[1]);
                const total = parseInt(matches[2]);
                const progress = (practiced / total) * 100;
                
                // 创建进度条
                const progressBar = document.createElement('div');
                progressBar.className = 'progress-bar';
                progressBar.style.width = '100%';
                progressBar.style.height = '6px';
                progressBar.style.backgroundColor = '#e8e8e8';
                progressBar.style.borderRadius = '3px';
                progressBar.style.marginTop = '10px';
                
                const progressFill = document.createElement('div');
                progressFill.className = 'progress-fill';
                progressFill.style.width = '0%';
                progressFill.style.height = '100%';
                progressFill.style.backgroundColor = '#52c41a';
                progressFill.style.borderRadius = '3px';
                progressFill.style.transition = 'width 1s ease';
                
                progressBar.appendChild(progressFill);
                statsElement.parentNode.appendChild(progressBar);
                
                // 延迟设置进度，产生动画效果
                setTimeout(() => {
                    progressFill.style.width = `${progress}%`;
                }, 300);
            }
        }
    });
}

// 页面加载完成后初始化
async function initStudy() {
    handleTabs();
    handleSubjectFilter();
    addCardHoverEffects();
    handlePracticeStart();
    showLearningProgress();
    
    // 从API获取学习资料
    await fetchMaterials();
}

// 导出函数
export { initStudy };

// 如果是直接在浏览器中运行，自动初始化
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', async () => {
        await initStudy();
    });
}