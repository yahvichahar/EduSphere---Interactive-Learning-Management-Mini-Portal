// ===== DATA =====
const coursesData = [
    {
        id: 1,
        title: "Web Design Fundamentals",
        description: "Learn the basics of creating beautiful, responsive websites using HTML, CSS, and modern design principles.",
        category: "Tech",
        instructor: {
            name: "Sarah Johnson",
            bio: "Senior UX Designer with 8 years of experience in web design and user research."
        },
        overview: "This comprehensive course covers all aspects of web design, from layout principles to color theory. You'll learn to create responsive designs that work seamlessly across all devices.",
        learningOutcomes: [
            "Master HTML5 semantics and best practices",
            "Create responsive layouts with CSS Grid and Flexbox",
            "Implement modern design principles",
            "Optimize websites for performance"
        ],
        resources: [
            { name: "CSS Grid Guide", url: "#" },
            { name: "Design Checklist PDF", url: "#" },
            { name: "Web Design Toolkit", url: "#" }
        ],
        difficulty: "Beginner",
        duration: "4 weeks",
        quizId: 1
    },
    {
        id: 2,
        title: "AI Basics and Machine Learning",
        description: "Introduction to artificial intelligence, machine learning algorithms, and practical applications in real-world scenarios.",
        category: "Tech",
        instructor: {
            name: "Dr. Rajesh Patel",
            bio: "AI researcher with PhD in Computer Science and 5 years of industry experience."
        },
        overview: "Explore the foundations of artificial intelligence and machine learning. This course introduces supervised and unsupervised learning, neural networks, and practical implementation techniques.",
        learningOutcomes: [
            "Understand ML algorithms and their applications",
            "Build and train simple neural networks",
            "Work with datasets and preprocessing",
            "Evaluate model performance"
        ],
        resources: [
            { name: "ML Algorithms PDF", url: "#" },
            { name: "Neural Network Guide", url: "#" },
            { name: "Python Code Templates", url: "#" }
        ],
        difficulty: "Intermediate",
        duration: "6 weeks",
        quizId: 2
    },
    {
        id: 3,
        title: "Data Ethics and Privacy",
        description: "Navigate the ethical considerations in data collection, usage, and protection in the digital age.",
        category: "Business",
        instructor: {
            name: "Emma Williams",
            bio: "Ethics consultant specializing in data privacy and regulatory compliance."
        },
        overview: "Understand the ethical implications of data usage and learn best practices for maintaining privacy. This course covers GDPR, data security, and responsible AI.",
        learningOutcomes: [
            "Understand data privacy regulations",
            "Implement ethical data practices",
            "Design privacy-preserving systems",
            "Handle data breaches responsibly"
        ],
        resources: [
            { name: "GDPR Compliance Guide", url: "#" },
            { name: "Privacy Policy Template", url: "#" },
            { name: "Ethics Case Studies", url: "#" }
        ],
        difficulty: "Beginner",
        duration: "3 weeks",
        quizId: 3
    },
    {
        id: 4,
        title: "Graphic Design Essentials",
        description: "Master the principles of visual design, color theory, typography, and create stunning digital graphics.",
        category: "Creative",
        instructor: {
            name: "Marcus Chen",
            bio: "Award-winning graphic designer with portfolio spanning tech, fashion, and media industries."
        },
        overview: "Learn to design visually appealing graphics from scratch. This course covers composition, color psychology, and modern design trends.",
        learningOutcomes: [
            "Master design principles and composition",
            "Work with color theory and psychology",
            "Choose and combine fonts effectively",
            "Create professional-quality graphics"
        ],
        resources: [
            { name: "Color Palette Generator", url: "#" },
            { name: "Typography Guide", url: "#" },
            { name: "Design Templates", url: "#" }
        ],
        difficulty: "Beginner",
        duration: "5 weeks",
        quizId: 4
    },
    {
        id: 5,
        title: "Business Strategy and Innovation",
        description: "Develop critical thinking and strategic planning skills for modern business environments.",
        category: "Business",
        instructor: {
            name: "Lisa Anderson",
            bio: "Business strategist and executive coach with Fortune 500 experience."
        },
        overview: "Learn how to develop and execute business strategies in competitive markets. This course covers market analysis, innovation frameworks, and strategic planning.",
        learningOutcomes: [
            "Analyze market trends and competition",
            "Develop viable business strategies",
            "Foster innovation and creativity",
            "Execute strategic plans effectively"
        ],
        resources: [
            { name: "SWOT Analysis Template", url: "#" },
            { name: "Business Model Canvas", url: "#" },
            { name: "Strategy Case Studies", url: "#" }
        ],
        difficulty: "Intermediate",
        duration: "4 weeks",
        quizId: 5
    },
    {
        id: 6,
        title: "Digital Marketing and SEO",
        description: "Learn to leverage digital channels for marketing and master search engine optimization techniques.",
        category: "Business",
        instructor: {
            name: "James Rodriguez",
            bio: "Digital marketer with expertise in SEO, content strategy, and social media analytics."
        },
        overview: "Understand the digital marketing landscape and SEO best practices. This course covers content strategy, keyword research, analytics, and conversion optimization.",
        learningOutcomes: [
            "Develop effective digital marketing strategies",
            "Optimize content for search engines",
            "Analyze marketing metrics and ROI",
            "Build engaging social media presence"
        ],
        resources: [
            { name: "SEO Checklist", url: "#" },
            { name: "Keyword Research Guide", url: "#" },
            { name: "Content Calendar Template", url: "#" }
        ],
        difficulty: "Beginner",
        duration: "5 weeks",
        quizId: 6
    },
    {
        id: 7,
        title: "Creative Writing and Content Creation",
        description: "Develop your writing skills and learn to create compelling content across various mediums and platforms.",
        category: "Creative",
        instructor: {
            name: "Sophia Blake",
            bio: "Published author and content strategist specializing in digital storytelling."
        },
        overview: "Master the art of creative writing and content creation. This course covers narrative structure, character development, and platform-specific writing strategies.",
        learningOutcomes: [
            "Develop compelling storytelling techniques",
            "Write effectively for different platforms",
            "Create engaging editorial calendars",
            "Edit and refine content professionally"
        ],
        resources: [
            { name: "Writing Style Guide", url: "#" },
            { name: "Story Framework Templates", url: "#" },
            { name: "Editing Checklist", url: "#" }
        ],
        difficulty: "Beginner",
        duration: "4 weeks",
        quizId: 7
    },
    {
        id: 8,
        title: "Python Programming for Beginners",
        description: "Start your programming journey with Python, the most beginner-friendly and versatile programming language.",
        category: "Tech",
        instructor: {
            name: "Alex Kumar",
            bio: "Software engineer and educator with 10+ years of Python development experience."
        },
        overview: "Learn Python from scratch and build real-world applications. This course covers syntax, data structures, functions, and best practices.",
        learningOutcomes: [
            "Master Python syntax and fundamentals",
            "Work with data structures and functions",
            "Build practical applications",
            "Understand object-oriented programming"
        ],
        resources: [
            { name: "Python Cheat Sheet", url: "#" },
            { name: "Code Examples Repository", url: "#" },
            { name: "Practice Exercises", url: "#" }
        ],
        difficulty: "Beginner",
        duration: "6 weeks",
        quizId: 8
    }
];

const quizzesData = [
    {
        id: 1,
        courseId: 1,
        questions: [
            {
                id: 1,
                question: "What does CSS stand for?",
                options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Styling System", "Core Style Specification"],
                correctAnswer: 1
            },
            {
                id: 2,
                question: "Which HTML5 tag is used for semantic structure?",
                options: ["<div>", "<section>", "<span>", "<font>"],
                correctAnswer: 1
            },
            {
                id: 3,
                question: "What is the purpose of Flexbox in CSS?",
                options: ["To create 3D effects", "To design databases", "To create flexible layouts", "To manage fonts"],
                correctAnswer: 2
            },
            {
                id: 4,
                question: "Which property makes a website responsive?",
                options: ["responsive: true", "viewport meta tag", "mobile-first approach", "Both B and C"],
                correctAnswer: 3
            },
            {
                id: 5,
                question: "What is the CSS Box Model order?",
                options: ["Content, Padding, Margin, Border", "Margin, Border, Padding, Content", "Content, Border, Padding, Margin", "Padding, Content, Border, Margin"],
                correctAnswer: 1
            },
            {
                id: 6,
                question: "Which is NOT a valid CSS display value?",
                options: ["flexbox", "grid", "inline", "block"],
                correctAnswer: 0
            }
        ]
    },
    {
        id: 2,
        courseId: 2,
        questions: [
            {
                id: 1,
                question: "What is the primary goal of supervised learning?",
                options: ["To find patterns without labels", "To predict output based on labeled input", "To cluster similar data points", "To reduce dimensionality"],
                correctAnswer: 1
            },
            {
                id: 2,
                question: "Which algorithm is used for classification?",
                options: ["K-means", "Decision Trees", "PCA", "t-SNE"],
                correctAnswer: 1
            },
            {
                id: 3,
                question: "What does neural network's activation function do?",
                options: ["Stores data", "Adds non-linearity to the model", "Reduces overfitting", "Normalizes inputs"],
                correctAnswer: 1
            },
            {
                id: 4,
                question: "What is overfitting?",
                options: ["Using too few features", "Model learns noise in training data", "Using appropriate model complexity", "Increasing batch size"],
                correctAnswer: 1
            },
            {
                id: 5,
                question: "Which loss function is used for binary classification?",
                options: ["Mean Squared Error", "Binary Cross-Entropy", "Mean Absolute Error", "Hinge Loss"],
                correctAnswer: 1
            },
            {
                id: 6,
                question: "What does backpropagation do in neural networks?",
                options: ["Forward passes data", "Calculates and updates weights", "Normalizes features", "Splits data"],
                correctAnswer: 1
            }
        ]
    },
    {
        id: 3,
        courseId: 3,
        questions: [
            {
                id: 1,
                question: "What does GDPR stand for?",
                options: ["General Data Protection Regulation", "General Data Privacy Rule", "Global Data Protection Requirements", "Government Data Processing Regulation"],
                correctAnswer: 0
            },
            {
                id: 2,
                question: "Which is NOT a principle of data ethics?",
                options: ["Transparency", "Accountability", "Maximizing profit", "Fairness"],
                correctAnswer: 2
            },
            {
                id: 3,
                question: "What is data anonymization?",
                options: ["Storing data on anonymous servers", "Removing identifying information", "Encrypting all data", "Deleting sensitive data"],
                correctAnswer: 1
            },
            {
                id: 4,
                question: "Which regulation applies to EU citizens' data?",
                options: ["CCPA", "GDPR", "HIPAA", "PCI DSS"],
                correctAnswer: 1
            },
            {
                id: 5,
                question: "What is informed consent in data collection?",
                options: ["Silent agreement", "Users knowing and agreeing to data usage", "Legal documentation only", "Terms of service alone"],
                correctAnswer: 1
            },
            {
                id: 6,
                question: "What should you do if a data breach occurs?",
                options: ["Ignore it", "Immediately notify affected users", "Wait and see", "Consult competitors"],
                correctAnswer: 1
            }
        ]
    },
    {
        id: 4,
        courseId: 4,
        questions: [
            {
                id: 1,
                question: "What is the primary principle of design composition?",
                options: ["Symmetry only", "Balance and visual hierarchy", "Maximizing colors", "Random placement"],
                correctAnswer: 1
            },
            {
                id: 2,
                question: "What color combination creates maximum contrast?",
                options: ["Complementary colors", "Analogous colors", "Monochromatic colors", "Neutral colors"],
                correctAnswer: 0
            },
            {
                id: 3,
                question: "What is kerning in typography?",
                options: ["Font weight", "Space between characters", "Line height", "Font size"],
                correctAnswer: 1
            },
            {
                id: 4,
                question: "Which principle guides the viewer's eye?",
                options: ["Color", "Visual hierarchy", "Contrast", "Alignment"],
                correctAnswer: 1
            },
            {
                id: 5,
                question: "What is negative space?",
                options: ["Dark colors only", "Empty or unoccupied space", "Transparent backgrounds", "Grayscale designs"],
                correctAnswer: 1
            },
            {
                id: 6,
                question: "Which design trend emphasizes simplicity?",
                options: ["Maximalism", "Skeuomorphism", "Minimalism", "Brutalism"],
                correctAnswer: 2
            }
        ]
    },
    {
        id: 5,
        courseId: 5,
        questions: [
            {
                id: 1,
                question: "What does SWOT analysis stand for?",
                options: ["Strength, Weakness, Opportunity, Threat", "Sales, Weakness, Opportunity, Timeline", "Strength, Worth, Objective, Target", "Success, Wealth, Operation, Trade"],
                correctAnswer: 0
            },
            {
                id: 2,
                question: "Which Porter's force represents supplier power?",
                options: ["Competitive rivalry", "Threat of substitutes", "Bargaining power of suppliers", "Threat of new entrants"],
                correctAnswer: 2
            },
            {
                id: 3,
                question: "What is a value proposition?",
                options: ["Company's budget", "Promise of value for customers", "Stock price", "Marketing budget"],
                correctAnswer: 1
            },
            {
                id: 4,
                question: "What does disruption mean in business?",
                options: ["Creating conflict", "Introducing innovation that changes market", "Reducing sales", "Hiring new staff"],
                correctAnswer: 1
            },
            {
                id: 5,
                question: "Which is a key component of strategic planning?",
                options: ["Guessing trends", "Ignoring competitors", "Setting clear objectives", "Avoiding risk"],
                correctAnswer: 2
            },
            {
                id: 6,
                question: "What is the first step in developing strategy?",
                options: ["Implementing changes", "Market analysis and assessment", "Hiring consultants", "Launching products"],
                correctAnswer: 1
            }
        ]
    },
    {
        id: 6,
        courseId: 6,
        questions: [
            {
                id: 1,
                question: "What does SEO stand for?",
                options: ["Search Engine Optimization", "Search Engine Organization", "Social Engine Operations", "Strategic Engine Operations"],
                correctAnswer: 0
            },
            {
                id: 2,
                question: "Which factor is most important for SEO?",
                options: ["Meta tags only", "High-quality content", "Keyword density", "Link color"],
                correctAnswer: 1
            },
            {
                id: 3,
                question: "What is a backlink?",
                options: ["Internal page links", "Links from other websites", "Footer links", "Previous pages visited"],
                correctAnswer: 1
            },
            {
                id: 4,
                question: "What is the primary goal of SEM?",
                options: ["Social engagement", "Search visibility through paid ads", "Email marketing", "Content distribution"],
                correctAnswer: 1
            },
            {
                id: 5,
                question: "What does CTR stand for?",
                options: ["Click-Through Rate", "Content Traffic Ratio", "Conversion Time Rate", "Click Total Result"],
                correctAnswer: 0
            },
            {
                id: 6,
                question: "Which metric measures website performance?",
                options: ["Impressions only", "Bounce rate and conversion rate", "Social likes", "Email open rate"],
                correctAnswer: 1
            }
        ]
    },
    {
        id: 7,
        courseId: 7,
        questions: [
            {
                id: 1,
                question: "What is the main element of narrative structure?",
                options: ["Only dialogue", "Beginning, middle, end", "Long descriptions", "Many characters"],
                correctAnswer: 1
            },
            {
                id: 2,
                question: "What is show, don't tell in writing?",
                options: ["Display on screens", "Using action to convey meaning", "Speaking to audience", "Using slides"],
                correctAnswer: 1
            },
            {
                id: 3,
                question: "What makes a headline engaging?",
                options: ["Long sentences", "Curiosity or value proposition", "Complicated words", "Multiple questions"],
                correctAnswer: 1
            },
            {
                id: 4,
                question: "What is tone in writing?",
                options: ["Loudness", "Author's attitude and voice", "Color", "Background music"],
                correctAnswer: 1
            },
            {
                id: 5,
                question: "Which platform requires different writing style?",
                options: ["All are the same", "Twitter vs. Blog vs. LinkedIn", "Only video platforms", "Only emails"],
                correctAnswer: 1
            },
            {
                id: 6,
                question: "What is the purpose of an edit?",
                options: ["To add more words", "To refine clarity and correctness", "To change the topic", "To add images"],
                correctAnswer: 1
            }
        ]
    },
    {
        id: 8,
        courseId: 8,
        questions: [
            {
                id: 1,
                question: "What is Python's main philosophy?",
                options: ["Speed at all costs", "Readability and simplicity", "Complex syntax", "Minimal features"],
                correctAnswer: 1
            },
            {
                id: 2,
                question: "Which data structure is ordered and mutable?",
                options: ["Tuple", "Set", "List", "Dictionary"],
                correctAnswer: 2
            },
            {
                id: 3,
                question: "What keyword is used to create a function?",
                options: ["function", "def", "define", "func"],
                correctAnswer: 1
            },
            {
                id: 4,
                question: "What is a loop used for?",
                options: ["Making circles", "Repeating code blocks", "Storing data", "Creating variables"],
                correctAnswer: 1
            },
            {
                id: 5,
                question: "What is the purpose of an if statement?",
                options: ["Creating loops", "Making conditional decisions", "Defining functions", "Importing libraries"],
                correctAnswer: 1
            },
            {
                id: 6,
                question: "Which is NOT a built-in Python data type?",
                options: ["int", "string", "array", "float"],
                correctAnswer: 2
            }
        ]
    }
];

// ===== STATE =====
let currentUser = null;
let currentPage = 'login';
let selectedCourse = null;
let currentFilter = 'All';
let quizAnswers = {};

// ===== LOGIN VALIDATION =====
function validateUsername(username) {
    return username.length >= 4;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();

    let isValid = true;
    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');

    // Clear previous errors
    usernameError.classList.remove('show');
    emailError.classList.remove('show');
    document.getElementById('username').classList.remove('error');
    document.getElementById('email').classList.remove('error');

    // Validate username
    if (!validateUsername(username)) {
        isValid = false;
        usernameError.textContent = 'Username must be at least 4 characters';
        usernameError.classList.add('show');
        document.getElementById('username').classList.add('error');
    }

    // Validate email
    if (!validateEmail(email)) {
        isValid = false;
        emailError.textContent = 'Please enter a valid email address';
        emailError.classList.add('show');
        document.getElementById('email').classList.add('error');
    }

    if (isValid) {
        currentUser = { username, email };
        showModal(
            'Welcome',
            'Login successful! Redirecting to courses...',
            [{ text: 'Continue', action: goToCatalog, primary: true }]
        );
    }
}

// ===== NAVIGATION =====
function goToCatalog() {
    closeModal();
    currentPage = 'catalog';
    renderPage();
    renderCoursesCatalog();
}

function goToCourseDetail(courseId) {
    selectedCourse = coursesData.find(c => c.id === courseId);
    currentPage = 'courseDetail';
    renderPage();
    renderCourseDetail();
}

function goToQuiz() {
    currentPage = 'quiz';
    quizAnswers = {};
    renderPage();
    renderQuiz();
}

function handleLogout() {
    showModal(
        'Logout',
        'Are you sure you want to logout?',
        [
            { text: 'Cancel', action: closeModal },
            { text: 'Logout', action: performLogout, primary: true }
        ]
    );
}

function performLogout() {
    closeModal();
    currentUser = null;
    currentPage = 'login';
    selectedCourse = null;
    quizAnswers = {};
    document.getElementById('loginForm').reset();
    renderPage();
}

// ===== RENDER PAGE =====
function renderPage() {
    const loginPage = document.getElementById('loginPage');
    const catalogPage = document.getElementById('catalogPage');
    const courseDetailPage = document.getElementById('courseDetailPage');
    const quizPage = document.getElementById('quizPage');
    const header = document.querySelector('header');
    const userInfo = document.querySelector('.user-info');
    const logoutBtn = document.getElementById('logoutBtn');

    // Hide all pages
    loginPage.style.display = 'none';
    catalogPage.classList.remove('active');
    courseDetailPage.classList.remove('active');
    quizPage.classList.remove('active');

    if (currentPage === 'login') {
        loginPage.style.display = 'flex';
        header.style.display = 'none';
        userInfo.classList.remove('active');
        logoutBtn.classList.add('hidden');
    } else {
        loginPage.style.display = 'none';
        header.style.display = 'block';

        if (currentUser) {
            userInfo.classList.add('active');
            logoutBtn.classList.remove('hidden');
            document.getElementById('headerUsername').textContent = currentUser.username;
        } else {
            userInfo.classList.remove('active');
            logoutBtn.classList.add('hidden');
        }

        if (currentPage === 'catalog') {
            catalogPage.classList.add('active');
        } else if (currentPage === 'courseDetail') {
            courseDetailPage.classList.add('active');
        } else if (currentPage === 'quiz') {
            quizPage.classList.add('active');
        }
    }
}

// ===== COURSE CATALOG =====
function renderCoursesCatalog() {
    const welcomeMessage = document.getElementById('welcomeMessage');
    welcomeMessage.textContent = `Explore our collection of ${coursesData.length} courses. Pick one to start learning!`;

    // Render filter buttons
    const filterContainer = document.getElementById('filterContainer');
    filterContainer.innerHTML = '';
    const categories = ['All', ...new Set(coursesData.map(c => c.category))];

    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${category === 'All' ? 'active' : ''}`;
        btn.textContent = category;
        btn.onclick = () => filterCourses(category);
        filterContainer.appendChild(btn);
    });

    // Render courses
    renderCoursesGrid();
}

function filterCourses(category) {
    currentFilter = category;

    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent === category);
    });

    // Update courses visibility
    renderCoursesGrid();
}

function renderCoursesGrid() {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    coursesData.forEach(course => {
        const card = document.createElement('div');
        card.className = `course-card ${currentFilter === 'All' || course.category === currentFilter ? 'active' : ''}`;

        card.innerHTML = `
            <div class="course-card-header">
                <span class="course-category">${course.category}</span>
                <h3 class="course-title">${course.title}</h3>
            </div>
            <div class="course-card-body">
                <p class="course-description">${course.description}</p>
                <button class="view-btn" onclick="goToCourseDetail(${course.id})">View Course</button>
            </div>
        `;

        coursesGrid.appendChild(card);
    });
}

// ===== COURSE DETAIL =====
function renderCourseDetail() {
    if (!selectedCourse) return;

    document.getElementById('detailTitle').textContent = selectedCourse.title;
    document.getElementById('detailDuration').textContent = selectedCourse.duration;
    document.getElementById('detailDifficulty').textContent = selectedCourse.difficulty;
    document.getElementById('detailCategory').textContent = selectedCourse.category;
    document.getElementById('detailOverview').textContent = selectedCourse.overview;
    document.getElementById('detailInstructor').textContent = selectedCourse.instructor.name;
    document.getElementById('detailInstructorBio').textContent = selectedCourse.instructor.bio;

    // Render learning outcomes
    const outcomesList = document.getElementById('detailOutcomes');
    outcomesList.innerHTML = '';
    selectedCourse.learningOutcomes.forEach(outcome => {
        const li = document.createElement('li');
        li.textContent = outcome;
        outcomesList.appendChild(li);
    });

    // Render resources
    const resourcesList = document.getElementById('detailResources');
    resourcesList.innerHTML = '';
    selectedCourse.resources.forEach(resource => {
        const li = document.createElement('li');
        li.className = 'resource-item';
        li.innerHTML = `
            <span class="resource-icon">F</span>
            <a href="${resource.url}" class="resource-link">${resource.name}</a>
        `;
        resourcesList.appendChild(li);
    });
}

// ===== QUIZ =====
function renderQuiz() {
    if (!selectedCourse) return;

    const quiz = quizzesData.find(q => q.id === selectedCourse.quizId);
    if (!quiz) return;

    document.getElementById('quizTitle').textContent = `${selectedCourse.title} - Quiz`;
    document.getElementById('totalQuestions').textContent = quiz.questions.length;

    const container = document.getElementById('questionsContainer');
    container.innerHTML = '';

    quiz.questions.forEach((question, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-wrapper';

        let optionsHTML = '';
        question.options.forEach((option, optIndex) => {
            optionsHTML += `
                <label class="option">
                    <input type="radio" name="question-${question.id}" value="${optIndex}">
                    <span class="option-text">${option}</span>
                </label>
            `;
        });

        questionDiv.innerHTML = `
            <div class="question-number">Question ${index + 1}</div>
            <div class="question-text">${question.question}</div>
            <div class="options-container">
                ${optionsHTML}
            </div>
        `;

        container.appendChild(questionDiv);
    });

    // Add event listeners for selection tracking
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const questionId = e.target.name.split('-')[1];
            quizAnswers[questionId] = parseInt(e.target.value);

            // Update UI
            e.target.closest('.options-container').querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            e.target.closest('.option').classList.add('selected');
        });
    });
}

function submitQuiz(event) {
    event.preventDefault();

    const quiz = quizzesData.find(q => q.id === selectedCourse.quizId);
    if (!quiz) return;

    // Check if all questions are answered
    if (Object.keys(quizAnswers).length !== quiz.questions.length) {
        showModal('Incomplete Quiz', 'Please answer all questions before submitting.');
        return;
    }

    // Calculate score
    let correctCount = 0;
    let answersReview = [];

    quiz.questions.forEach(question => {
        const userAnswer = quizAnswers[question.id];
        const isCorrect = userAnswer === question.correctAnswer;

        if (isCorrect) correctCount++;

        answersReview.push({
            question: question.question,
            isCorrect,
            userAnswer: question.options[userAnswer],
            correctAnswer: question.options[question.correctAnswer]
        });
    });

    const score = Math.round((correctCount / quiz.questions.length) * 100);

    // Show result modal
    showQuizResult(correctCount, quiz.questions.length, score, answersReview);
}

function showQuizResult(correct, total, percentage, answersReview) {
    let message = `<div class="score-display">
        <div class="score-circle">
            <div class="score-value">${correct}/${total}</div>
            <div class="score-label">Correct</div>
        </div>
        <div class="score-percentage">${percentage}%</div>
        <div class="score-message">`;

    if (percentage >= 80) {
        message += 'Excellent! You passed with flying colors!';
    } else if (percentage >= 60) {
        message += 'Good job! You passed the quiz.';
    } else {
        message += 'You need to review the course material. Try again!';
    }

    message += `</div></div>
        <div class="answers-review">
            <h3 style="margin-bottom: 1rem; font-size: 1.1rem; font-weight: 700; color: var(--text-dark);">Answer Review</h3>`;

    answersReview.forEach(answer => {
        const answerClass = answer.isCorrect ? 'correct' : 'incorrect';
        message += `
            <div class="answer-item ${answerClass}">
                <div class="answer-question">${answer.question}</div>
                <div class="answer-details">
                    <div class="answer-option">Your answer: <span class="${answerClass}-answer">${answer.userAnswer}</span></div>
                    ${!answer.isCorrect ? `<div class="answer-option">Correct answer: <span class="correct-answer">${answer.correctAnswer}</span></div>` : ''}
                </div>
            </div>
        `;
    });

    message += '</div>';

    showModal(
        'Quiz Results',
        message,
        [
            { text: 'Return to Courses', action: goToCatalog },
            { text: 'Logout', action: performLogout, primary: true }
        ]
    );
}

// ===== MODAL =====
function showModal(title, body, buttons = []) {
    const modal = document.getElementById('modalOverlay');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = body;

    const footer = document.getElementById('modalFooter');
    footer.innerHTML = '';

    if (buttons.length === 0) {
        const btn = document.createElement('button');
        btn.className = 'modal-btn modal-btn-primary';
        btn.textContent = 'OK';
        btn.onclick = closeModal;
        footer.appendChild(btn);
    } else {
        buttons.forEach(button => {
            const btn = document.createElement('button');
            btn.className = `modal-btn ${button.primary ? 'modal-btn-primary' : 'modal-btn-secondary'}`;
            btn.textContent = button.text;
            btn.onclick = button.action;
            footer.appendChild(btn);
        });
    }

    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
}

// Close modal when clicking overlay
document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') {
        closeModal();
    }
});

// Initialize
renderPage();
