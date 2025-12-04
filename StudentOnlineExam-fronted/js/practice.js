// 练习页面相关JavaScript

// 获取URL参数
function getUrlParams() {
    const params = {};
    const queryString = window.location.search.substring(1);
    const pairs = queryString.split('&');
    pairs.forEach(pair => {
        const [key, value] = pair.split('=');
        params[decodeURIComponent(key)] = decodeURIComponent(value);
    });
    return params;
}

// 模拟题目数据
const mockQuestions = {
    single: [
        {
            id: 1,
            content: 'Java中，哪个类是所有类的父类？',
            type: 'SINGLE_CHOICE',
            options: [
                { letter: 'A', content: 'java.lang.Object' },
                { letter: 'B', content: 'java.lang.Class' },
                { letter: 'C', content: 'java.lang.String' },
                { letter: 'D', content: 'java.lang.System' }
            ],
            answer: 'A',
            explanation: '在Java中，java.lang.Object是所有类的直接或间接父类，每个类都继承自Object。'
        },
        {
            id: 2,
            content: 'IP地址192.168.1.1属于哪个网络类别？',
            type: 'SINGLE_CHOICE',
            options: [
                { letter: 'A', content: 'A类' },
                { letter: 'B', content: 'B类' },
                { letter: 'C', content: 'C类' },
                { letter: 'D', content: 'D类' }
            ],
            answer: 'C',
            explanation: 'C类IP地址的第一个字节范围是192-223，所以192.168.1.1属于C类网络。'
        },
        {
            id: 3,
            content: 'SQL中，用于查询数据的语句是？',
            type: 'SINGLE_CHOICE',
            options: [
                { letter: 'A', content: 'INSERT' },
                { letter: 'B', content: 'SELECT' },
                { letter: 'C', content: 'UPDATE' },
                { letter: 'D', content: 'DELETE' }
            ],
            answer: 'B',
            explanation: 'SELECT语句用于从数据库中查询数据，INSERT用于插入数据，UPDATE用于更新数据，DELETE用于删除数据。'
        },
        {
            id: 4,
            content: '在TCP/IP协议栈中，哪一层负责端到端的连接建立？',
            type: 'SINGLE_CHOICE',
            options: [
                { letter: 'A', content: '物理层' },
                { letter: 'B', content: '数据链路层' },
                { letter: 'C', content: '网络层' },
                { letter: 'D', content: '传输层' }
            ],
            answer: 'D',
            explanation: '传输层（如TCP协议）负责端到端的连接建立、数据传输和错误恢复。'
        },
        {
            id: 5,
            content: '软件工程中，瀑布模型的正确顺序是？',
            type: 'SINGLE_CHOICE',
            options: [
                { letter: 'A', content: '设计-需求-编码-测试-维护' },
                { letter: 'B', content: '需求-设计-编码-测试-维护' },
                { letter: 'C', content: '需求-编码-设计-测试-维护' },
                { letter: 'D', content: '测试-设计-编码-需求-维护' }
            ],
            answer: 'B',
            explanation: '瀑布模型按照线性顺序进行：需求分析、系统设计、编码实现、测试验证、运行维护。'
        }
    ],
    multiple: [
        {
            id: 1,
            content: '以下哪些是Java的基本数据类型？',
            type: 'MULTIPLE_CHOICE',
            options: [
                { letter: 'A', content: 'int' },
                { letter: 'B', content: 'String' },
                { letter: 'C', content: 'boolean' },
                { letter: 'D', content: 'char' }
            ],
            answer: 'A,C,D',
            explanation: 'Java的基本数据类型包括byte、short、int、long、float、double、char、boolean。String是引用类型。'
        },
        {
            id: 2,
            content: 'Java中，线程的生命周期包括哪些状态？',
            type: 'MULTIPLE_CHOICE',
            options: [
                { letter: 'A', content: '新建状态' },
                { letter: 'B', content: '就绪状态' },
                { letter: 'C', content: '运行状态' },
                { letter: 'D', content: '阻塞状态' }
            ],
            answer: 'A,B,C,D',
            explanation: 'Java线程的生命周期包括新建(New)、就绪(Runnable)、运行(Running)、阻塞(Blocked)和终止(Terminated)状态。'
        },
        {
            id: 3,
            content: '以下哪些属于面向对象编程的特性？',
            type: 'MULTIPLE_CHOICE',
            options: [
                { letter: 'A', content: '封装' },
                { letter: 'B', content: '继承' },
                { letter: 'C', content: '多态' },
                { letter: 'D', content: '指针' }
            ],
            answer: 'A,B,C',
            explanation: '面向对象编程的三大特性是封装、继承和多态。指针不是面向对象的特性。'
        },
        {
            id: 4,
            content: '以下哪些属于数据库事务的特性？',
            type: 'MULTIPLE_CHOICE',
            options: [
                { letter: 'A', content: '原子性' },
                { letter: 'B', content: '一致性' },
                { letter: 'C', content: '隔离性' },
                { letter: 'D', content: '持久性' }
            ],
            answer: 'A,B,C,D',
            explanation: '数据库事务具有ACID特性：原子性(Atomicity)、一致性(Consistency)、隔离性(Isolation)、持久性(Durability)。'
        },
        {
            id: 5,
            content: '以下哪些排序算法是稳定的？',
            type: 'MULTIPLE_CHOICE',
            options: [
                { letter: 'A', content: '冒泡排序' },
                { letter: 'B', content: '插入排序' },
                { letter: 'C', content: '快速排序' },
                { letter: 'D', content: '归并排序' }
            ],
            answer: 'A,B,D',
            explanation: '稳定的排序算法包括冒泡排序、插入排序、归并排序等。快速排序是不稳定的。'
        }
    ],
    judgment: [
        {
            id: 1,
            content: 'MySQL中，主键约束可以确保数据的唯一性。',
            type: 'TRUE_FALSE',
            answer: 'true',
            explanation: '主键约束(Primary Key)用于唯一标识表中的每一行记录，确保数据的唯一性。'
        },
        {
            id: 2,
            content: 'Java是一种编译型语言。',
            type: 'TRUE_FALSE',
            answer: 'true',
            explanation: 'Java是一种先编译后解释的语言，源代码先被编译为字节码(.class文件)，然后由JVM解释执行。'
        },
        {
            id: 3,
            content: 'HTTP协议是一种无状态协议。',
            type: 'TRUE_FALSE',
            answer: 'true',
            explanation: 'HTTP协议本身是无状态的，不会保存客户端的状态信息，每次请求都是独立的。'
        },
        {
            id: 4,
            content: '数组的大小在创建后可以动态调整。',
            type: 'TRUE_FALSE',
            answer: 'false',
            explanation: '在大多数编程语言中，数组的大小在创建后是固定的，不能动态调整。需要动态调整大小的情况通常使用集合类。'
        },
        {
            id: 5,
            content: '二叉树的中序遍历会按照从小到大的顺序访问节点（假设是二叉搜索树）。',
            type: 'TRUE_FALSE',
            answer: 'true',
            explanation: '对于二叉搜索树，中序遍历的结果正好是节点值从小到大排序的序列。'
        }
    ],
    blank: [
        {
            id: 1,
            content: '进程的三种基本状态是_____、_____和_____。',
            type: 'FILL_BLANK',
            answer: '就绪、运行、阻塞',
            explanation: '进程的三种基本状态包括就绪状态（等待CPU调度）、运行状态（占用CPU执行）和阻塞状态（等待某个事件发生）。'
        },
        {
            id: 2,
            content: 'SQL中，用于删除表中所有数据但保留表结构的语句是_____。',
            type: 'FILL_BLANK',
            answer: 'TRUNCATE TABLE',
            explanation: 'TRUNCATE TABLE语句用于删除表中的所有行，但保留表结构。与DELETE FROM不同，TRUNCATE操作更快但不能回滚。'
        },
        {
            id: 3,
            content: 'Java中，用于处理异常的关键字组合是_____、_____和_____。',
            type: 'FILL_BLANK',
            answer: 'try、catch、finally',
            explanation: 'Java使用try-catch-finally语句块来处理异常。try包含可能抛出异常的代码，catch捕获并处理异常，finally包含无论是否发生异常都会执行的代码。'
        },
        {
            id: 4,
            content: '在OSI七层模型中，负责数据格式转换和加密的是_____层。',
            type: 'FILL_BLANK',
            answer: '表示',
            explanation: 'OSI七层模型中的表示层(Presentation Layer)负责数据的格式转换、加密解密、压缩解压缩等功能。'
        },
        {
            id: 5,
            content: '时间复杂度为O(n log n)的排序算法有_____和_____。',
            type: 'FILL_BLANK',
            answer: '快速排序、归并排序',
            explanation: '快速排序和归并排序的平均时间复杂度都是O(n log n)，是比较高效的排序算法。'
        }
    ],
    essay: [
        {
            id: 1,
            content: '简述数据库事务的四大特性。',
            type: 'ESSAY',
            answer: '数据库事务具有四大特性，即ACID特性：\n1. 原子性(Atomicity)：事务是一个不可分割的工作单位，事务中的操作要么全部成功，要么全部失败回滚。\n2. 一致性(Consistency)：事务执行前后，数据库从一个一致性状态转换到另一个一致性状态。\n3. 隔离性(Isolation)：多个事务并发执行时，一个事务的执行不应影响其他事务的执行。\n4. 持久性(Durability)：事务一旦提交，其结果应该永久保存在数据库中，即使发生系统崩溃也不会丢失。',
            explanation: 'ACID特性是数据库事务处理的基石，确保了数据的完整性和可靠性。'
        },
        {
            id: 2,
            content: '解释什么是死锁，以及如何预防死锁。',
            type: 'ESSAY',
            answer: '死锁是指两个或多个进程在执行过程中，因争夺资源而造成的一种互相等待的现象，若无外力作用，它们都将无法推进下去。\n\n预防死锁的方法包括：\n1. 破坏互斥条件：允许资源共享使用，但这在许多情况下不可行。\n2. 破坏请求和保持条件：要求进程一次性申请所有需要的资源。\n3. 破坏不剥夺条件：允许进程在需要时可以抢占其他进程的资源。\n4. 破坏循环等待条件：对资源进行编号，要求进程按顺序申请资源。',
            explanation: '死锁是操作系统中的重要概念，理解死锁的原因和预防方法对于系统设计至关重要。'
        },
        {
            id: 3,
            content: '简述HTTP协议的主要特点和工作原理。',
            type: 'ESSAY',
            answer: 'HTTP(HyperText Transfer Protocol)是一种用于分布式、协作式和超媒体信息系统的应用层协议。\n\n主要特点：\n1. 简单快速：基于请求-响应模型，客户端发送请求，服务器返回响应。\n2. 无状态：协议本身不保存客户端的状态信息。\n3. 灵活：可以传输任意类型的数据。\n4. 基于TCP/IP：使用TCP作为传输层协议，确保数据传输的可靠性。\n\n工作原理：\n1. 客户端与服务器建立TCP连接。\n2. 客户端发送HTTP请求。\n3. 服务器接收请求并处理。\n4. 服务器返回HTTP响应。\n5. 客户端接收响应并关闭连接（HTTP/1.0）或保持连接（HTTP/1.1）。',
            explanation: 'HTTP是Web通信的基础，理解其特点和工作原理对于Web开发非常重要。'
        },
        {
            id: 4,
            content: '解释什么是面向对象编程，以及它的主要优势。',
            type: 'ESSAY',
            answer: '面向对象编程(Object-Oriented Programming, OOP)是一种编程范式，它将数据和操作数据的方法封装在对象中，通过对象之间的交互来完成程序功能。\n\n主要优势：\n1. 封装性：将数据和方法封装在对象内部，提高代码的安全性和可维护性。\n2. 继承性：子类可以继承父类的属性和方法，减少代码重复，提高代码复用性。\n3. 多态性：允许不同类的对象对同一消息作出不同的响应，提高代码的灵活性和扩展性。\n4. 抽象性：通过抽象类和接口，隐藏复杂的实现细节，只提供必要的接口。\n5. 更好的代码组织：使代码更加模块化，易于管理和维护。',
            explanation: '面向对象编程是现代编程的主流范式，大多数现代编程语言都支持面向对象编程。'
        },
        {
            id: 5,
            content: '简述计算机网络中的OSI七层模型和TCP/IP四层模型。',
            type: 'ESSAY',
            answer: 'OSI七层模型从下到上依次为：\n1. 物理层(Physical Layer)：负责数据的物理传输，如电缆、连接器等。\n2. 数据链路层(Data Link Layer)：负责数据帧的传输，处理物理层的错误。\n3. 网络层(Network Layer)：负责数据包的路由和转发。\n4. 传输层(Transport Layer)：负责端到端的数据传输，如TCP、UDP协议。\n5. 会话层(Session Layer)：负责建立、维护和终止会话。\n6. 表示层(Presentation Layer)：负责数据的格式转换、加密等。\n7. 应用层(Application Layer)：为应用程序提供接口，如HTTP、FTP等协议。\n\nTCP/IP四层模型从下到上依次为：\n1. 网络接口层(Network Interface Layer)：对应OSI的物理层和数据链路层。\n2. 网络层(Internet Layer)：对应OSI的网络层，使用IP协议。\n3. 传输层(Transport Layer)：对应OSI的传输层，使用TCP或UDP协议。\n4. 应用层(Application Layer)：对应OSI的会话层、表示层和应用层。',
            explanation: '网络模型是理解计算机网络工作原理的重要工具，虽然OSI模型更详细，但TCP/IP模型在实际应用中更为广泛。'
        }
    ]
};

// 全局变量
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {};
let timerSeconds = 0;
let timerInterval = null;
let questionType = 'single';
let hasSubmittedCurrent = false;

// 初始化页面
function initPage() {
    // 获取URL参数中的题目类型
    const params = getUrlParams();
    questionType = params.type || 'single';
    
    // 设置页面标题
    const typeTitles = {
        single: '单选题练习',
        multiple: '多选题练习',
        judgment: '判断题练习',
        blank: '填空题练习',
        essay: '简答题练习'
    };
    
    const typeTexts = {
        single: '单选题',
        multiple: '多选题',
        judgment: '判断题',
        blank: '填空题',
        essay: '简答题'
    };
    
    document.getElementById('practice-title').textContent = typeTitles[questionType] || '题库练习';
    document.getElementById('question-type-text').textContent = typeTexts[questionType] || '单选题';
    
    // 获取对应类型的题目
    currentQuestions = mockQuestions[questionType] || mockQuestions.single;
    
    // 初始化用户答案
    currentQuestions.forEach(question => {
        userAnswers[question.id] = {
            answer: null,
            isCorrect: null,
            submitted: false
        };
    });
    
    // 渲染题目导航
    renderQuestionNavigation();
    
    // 显示第一道题
    showQuestion(0);
    
    // 启动计时器
    startTimer();
    
    // 绑定事件监听器
    bindEventListeners();
    
    // 检查登录状态
    checkLoginStatus();
}

// 渲染题目导航
function renderQuestionNavigation() {
    const container = document.getElementById('question-numbers');
    container.innerHTML = '';
    
    currentQuestions.forEach((question, index) => {
        const button = document.createElement('button');
        button.className = 'question-number-btn';
        button.textContent = index + 1;
        button.dataset.index = index;
        
        if (index === currentQuestionIndex) {
            button.classList.add('current');
        }
        
        if (userAnswers[question.id] && userAnswers[question.id].submitted) {
            button.classList.add('answered');
        }
        
        button.addEventListener('click', () => {
            showQuestion(parseInt(button.dataset.index));
        });
        
        container.appendChild(button);
    });
}

// 显示指定索引的题目
function showQuestion(index) {
    if (index < 0 || index >= currentQuestions.length) return;
    
    currentQuestionIndex = index;
    const question = currentQuestions[index];
    
    // 更新当前题目信息
    document.getElementById('current-question').textContent = index + 1;
    document.getElementById('total-questions').textContent = currentQuestions.length;
    document.getElementById('question-content').textContent = question.content;
    
    // 隐藏所有类型的答题区域
    document.getElementById('options-container').style.display = 'none';
    document.getElementById('judgment-container').style.display = 'none';
    document.getElementById('blank-container').style.display = 'none';
    document.getElementById('essay-container').style.display = 'none';
    
    // 隐藏反馈信息
    document.getElementById('feedback').style.display = 'none';
    
    // 根据题目类型显示对应的答题区域
    switch (questionType) {
        case 'single':
        case 'multiple':
            renderOptions(question.options);
            document.getElementById('options-container').style.display = 'flex';
            break;
        case 'judgment':
            // 重置判断题选项
            const judgmentOptions = document.querySelectorAll('.judgment-option');
            judgmentOptions.forEach(option => option.classList.remove('selected'));
            
            // 如果用户已有答案，选中对应选项
            if (userAnswers[question.id] && userAnswers[question.id].answer) {
                const selectedOption = Array.from(judgmentOptions).find(
                    option => option.dataset.value === userAnswers[question.id].answer
                );
                if (selectedOption) {
                    selectedOption.classList.add('selected');
                }
            }
            
            document.getElementById('judgment-container').style.display = 'flex';
            break;
        case 'blank':
            const blankInput = document.querySelector('.blank-input');
            blankInput.value = userAnswers[question.id] && userAnswers[question.id].answer || '';
            document.getElementById('blank-container').style.display = 'block';
            break;
        case 'essay':
            const essayInput = document.querySelector('.essay-input');
            essayInput.value = userAnswers[question.id] && userAnswers[question.id].answer || '';
            document.getElementById('essay-container').style.display = 'block';
            break;
    }
    
    // 更新按钮状态
    updateButtonStates();
    
    // 更新题目导航
    renderQuestionNavigation();
    
    // 更新提交按钮状态
    hasSubmittedCurrent = userAnswers[question.id] && userAnswers[question.id].submitted;
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.textContent = hasSubmittedCurrent ? '已提交' : '提交答案';
    submitBtn.disabled = hasSubmittedCurrent;
    
    // 如果已经提交，显示反馈
    if (hasSubmittedCurrent) {
        showFeedback(question.id);
    }
}

// 渲染选项（单选题和多选题）
function renderOptions(options) {
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    options.forEach(option => {
        const optionItem = document.createElement('div');
        optionItem.className = 'option-item';
        optionItem.dataset.letter = option.letter;
        
        const optionLetter = document.createElement('div');
        optionLetter.className = 'option-letter';
        optionLetter.textContent = option.letter;
        
        const optionContent = document.createElement('div');
        optionContent.className = 'option-content';
        optionContent.textContent = option.content;
        
        optionItem.appendChild(optionLetter);
        optionItem.appendChild(optionContent);
        
        // 处理单选题
        if (questionType === 'single') {
            optionItem.addEventListener('click', () => {
                // 如果已提交，不允许更改
                if (hasSubmittedCurrent) return;
                
                // 移除其他选项的选中状态
                const allOptions = document.querySelectorAll('.option-item');
                allOptions.forEach(opt => opt.classList.remove('selected'));
                
                // 添加当前选项的选中状态
                optionItem.classList.add('selected');
            });
        } 
        // 处理多选题
        else if (questionType === 'multiple') {
            optionItem.addEventListener('click', () => {
                // 如果已提交，不允许更改
                if (hasSubmittedCurrent) return;
                
                // 切换选中状态
                optionItem.classList.toggle('selected');
            });
        }
        
        // 如果用户已有答案，选中对应选项
        const currentQuestion = currentQuestions[currentQuestionIndex];
        const userAnswer = userAnswers[currentQuestion.id]?.answer;
        if (userAnswer) {
            if (questionType === 'single' && userAnswer === option.letter) {
                optionItem.classList.add('selected');
            } else if (questionType === 'multiple') {
                const selectedLetters = userAnswer.split(',');
                if (selectedLetters.includes(option.letter)) {
                    optionItem.classList.add('selected');
                }
            }
        }
        
        container.appendChild(optionItem);
    });
}

// 获取用户当前的答案
function getUserAnswer() {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    switch (questionType) {
        case 'single':
            const selectedSingleOption = document.querySelector('.option-item.selected');
            return selectedSingleOption ? selectedSingleOption.dataset.letter : null;
        case 'multiple':
            const selectedOptions = document.querySelectorAll('.option-item.selected');
            if (selectedOptions.length === 0) return null;
            const selectedLetters = Array.from(selectedOptions).map(option => option.dataset.letter);
            return selectedLetters.sort().join(',');
        case 'judgment':
            const selectedJudgment = document.querySelector('.judgment-option.selected');
            return selectedJudgment ? selectedJudgment.dataset.value : null;
        case 'blank':
            return document.querySelector('.blank-input').value.trim();
        case 'essay':
            return document.querySelector('.essay-input').value.trim();
        default:
            return null;
    }
}

// 提交答案
function submitAnswer() {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    const userAnswer = getUserAnswer();
    
    if (!userAnswer) {
        alert('请选择或输入答案后再提交');
        return;
    }
    
    // 检查答案是否正确
    const isCorrect = compareAnswers(userAnswer, currentQuestion.answer);
    
    // 保存用户答案
    userAnswers[currentQuestion.id] = {
        answer: userAnswer,
        isCorrect: isCorrect,
        submitted: true
    };
    
    // 更新状态
    hasSubmittedCurrent = true;
    document.getElementById('submit-btn').textContent = '已提交';
    document.getElementById('submit-btn').disabled = true;
    
    // 显示反馈
    showFeedback(currentQuestion.id);
    
    // 更新题目导航
    renderQuestionNavigation();
    
    // 启用下一题按钮
    document.getElementById('next-btn').disabled = false;
}

// 比较答案
function compareAnswers(userAnswer, correctAnswer) {
    if (questionType === 'blank' || questionType === 'essay') {
        // 填空题和简答题进行简单的包含关键词比较
        const userLower = userAnswer.toLowerCase();
        const correctLower = correctAnswer.toLowerCase();
        
        // 对于填空题，检查关键词是否存在
        if (questionType === 'blank') {
            const keywords = correctLower.split('、').map(k => k.trim());
            return keywords.every(keyword => userLower.includes(keyword));
        }
        
        // 对于简答题，检查主要要点是否覆盖
        const mainPoints = [
            '原子性', '一致性', '隔离性', '持久性',  // 数据库事务
            '死锁', '预防', '资源',                      // 死锁相关
            'http', '协议', '请求', '响应',               // HTTP相关
            '面向对象', '封装', '继承', '多态',             // OOP相关
            'osi', 'tcp/ip', '模型', '层'                 // 网络模型相关
        ];
        
        const userPoints = mainPoints.filter(point => userLower.includes(point));
        const correctPoints = mainPoints.filter(point => correctLower.includes(point));
        
        // 如果用户回答包含至少50%的主要要点，认为基本正确
        return userPoints.length >= correctPoints.length * 0.5;
    }
    
    // 其他题型直接比较
    return userAnswer === correctAnswer;
}

// 显示答题反馈
function showFeedback(questionId) {
    const feedback = document.getElementById('feedback');
    const result = document.querySelector('.feedback-result');
    const answer = document.querySelector('.feedback-answer span');
    const explanation = document.querySelector('.feedback-explanation span');
    
    const userAnswer = userAnswers[questionId];
    const question = currentQuestions.find(q => q.id === questionId);
    
    if (userAnswer && question) {
        if (userAnswer.isCorrect) {
            feedback.className = 'feedback correct';
            result.textContent = '✓ 回答正确！';
        } else {
            feedback.className = 'feedback incorrect';
            result.textContent = '✗ 回答错误';
        }
        
        answer.textContent = question.answer;
        explanation.textContent = question.explanation;
        
        feedback.style.display = 'block';
    }
}

// 更新按钮状态
function updateButtonStates() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === currentQuestions.length - 1;
    
    // 如果当前题目已提交，可以直接进入下一题
    const currentQuestion = currentQuestions[currentQuestionIndex];
    if (userAnswers[currentQuestion.id] && userAnswers[currentQuestion.id].submitted) {
        nextBtn.disabled = false;
    }
}

// 切换到上一题
function goToPrevQuestion() {
    if (currentQuestionIndex > 0) {
        showQuestion(currentQuestionIndex - 1);
    }
}

// 切换到下一题
function goToNextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        showQuestion(currentQuestionIndex + 1);
    }
}

// 启动计时器
function startTimer() {
    timerInterval = setInterval(() => {
        timerSeconds++;
        updateTimerDisplay();
    }, 1000);
}

// 更新计时器显示
function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
    const seconds = (timerSeconds % 60).toString().padStart(2, '0');
    document.getElementById('timer-display').textContent = `${minutes}:${seconds}`;
}

// 绑定事件监听器
function bindEventListeners() {
    // 提交按钮
    document.getElementById('submit-btn').addEventListener('click', submitAnswer);
    
    // 上一题按钮
    document.getElementById('prev-btn').addEventListener('click', goToPrevQuestion);
    
    // 下一题按钮
    document.getElementById('next-btn').addEventListener('click', goToNextQuestion);
    
    // 判断题选项
    const judgmentOptions = document.querySelectorAll('.judgment-option');
    judgmentOptions.forEach(option => {
        option.addEventListener('click', function() {
            if (hasSubmittedCurrent) return;
            
            judgmentOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    // 退出按钮
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    
    // ESC键返回上一页
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.history.back();
        }
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initPage);