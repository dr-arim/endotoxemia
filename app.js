// Quiz Application JavaScript
class MetabolicEndotoxemiaQuiz {
    constructor() {
        this.questions = [
            {
                id: 1,
                category: "Gut Symptoms",
                question: "Do you often feel bloated or gassy after meals?"
            },
            {
                id: 2,
                category: "Gut Symptoms", 
                question: "Do you struggle with chronic constipation or loose stools?"
            },
            {
                id: 3,
                category: "Gut Symptoms",
                question: "Do you get abdominal discomfort even when eating clean food?"
            },
            {
                id: 4,
                category: "Energy & Metabolism",
                question: "Do you wake up feeling tired even after 7–8 hrs of sleep?"
            },
            {
                id: 5,
                category: "Energy & Metabolism",
                question: "Have you noticed sudden food cravings (especially carbs/sugar)?"
            },
            {
                id: 6,
                category: "Energy & Metabolism",
                question: "Have your blood tests ever shown fatty liver, insulin resistance, or high triglycerides?"
            },
            {
                id: 7,
                category: "Skin & Inflammation",
                question: "Do you suffer from acne, rosacea, or unexplained skin inflammation?"
            },
            {
                id: 8,
                category: "Skin & Inflammation",
                question: "Do you often experience body pain, muscle stiffness, or restless legs without clear cause?"
            },
            {
                id: 9,
                category: "Brain & Nerves",
                question: "Do you get brain fog, poor focus, or memory lapses more than once a week?"
            },
            {
                id: 10,
                category: "Brain & Nerves",
                question: "Do you feel unexplained anxiety or mood swings linked to your gut health?"
            }
        ];

        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.showScreen('welcome-screen');
    }

    bindEvents() {
        // Start quiz button
        const startButton = document.getElementById('start-quiz-button');
        if (startButton) {
            startButton.addEventListener('click', () => this.startQuiz());
        }

        // Answer buttons
        const yesButton = document.getElementById('yes-button');
        const noButton = document.getElementById('no-button');
        
        if (yesButton) {
            yesButton.addEventListener('click', () => this.selectAnswer(true));
        }
        
        if (noButton) {
            noButton.addEventListener('click', () => this.selectAnswer(false));
        }

        // Results screen buttons
        const shareButton = document.getElementById('share-button');
        const instagramButton = document.getElementById('instagram-button');
        const consultationButton = document.getElementById('consultation-button');
        const retakeButton = document.getElementById('retake-button');
        
        if (shareButton) {
            shareButton.addEventListener('click', () => this.shareResults());
        }
        
        if (instagramButton) {
            instagramButton.addEventListener('click', () => this.followInstagram());
        }
        
        if (consultationButton) {
            consultationButton.addEventListener('click', () => this.bookConsultation());
        }
        
        if (retakeButton) {
            retakeButton.addEventListener('click', () => this.restart());
        }

        // Modal close button
        const closeModalButton = document.getElementById('close-modal-button');
        if (closeModalButton) {
            closeModalButton.addEventListener('click', () => this.closeModal());
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
    }

    showScreen(screenId) {
        // Hide all screens first
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen with small delay for smooth transition
        setTimeout(() => {
            const targetScreen = document.getElementById(screenId);
            if (targetScreen) {
                targetScreen.classList.add('active');
            }
        }, 150);
    }

    startQuiz() {
        this.showScreen('quiz-screen');
        this.displayQuestion();
    }

    updateProgress() {
        const progressFill = document.getElementById('progress-fill');
        const progressText = document.getElementById('progress-text');
        
        if (progressFill && progressText) {
            const percentage = ((this.currentQuestion + 1) / this.questions.length) * 100;
            progressFill.style.width = `${percentage}%`;
            progressText.textContent = `Question ${this.currentQuestion + 1} of ${this.questions.length}`;
        }
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        
        const categoryBadge = document.getElementById('category-badge');
        const questionText = document.getElementById('question-text');
        
        if (categoryBadge && questionText) {
            categoryBadge.textContent = question.category;
            questionText.textContent = question.question;
        }
        
        // Reset button states
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.classList.remove('selected', 'loading');
        });

        this.updateProgress();
    }

    selectAnswer(isYes) {
        // Prevent multiple selections
        if (document.querySelector('.answer-btn.loading')) return;

        // Add loading state
        const selectedBtn = isYes ? document.getElementById('yes-button') : document.getElementById('no-button');
        if (selectedBtn) {
            selectedBtn.classList.add('selected', 'loading');
        }

        // Store answer
        this.answers[this.currentQuestion] = isYes;
        if (isYes) this.score++;

        // Haptic feedback simulation
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }

        // Proceed to next question or results
        setTimeout(() => {
            this.nextQuestion();
        }, 600);
    }

    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.displayQuestion();
        } else {
            // Quiz completed, show results
            this.showResults();
        }
    }

    getRiskLevel(score) {
        if (score <= 3) {
            return {
                level: 'low-risk',
                title: 'Low Risk',
                description: 'Maintain gut health with lifestyle modifications',
                range: '0-3 YES'
            };
        } else if (score <= 6) {
            return {
                level: 'moderate-risk',
                title: 'Moderate Risk', 
                description: 'Possible dysbiosis + endotoxin leakage',
                range: '4-6 YES'
            };
        } else {
            return {
                level: 'high-risk',
                title: 'High Risk',
                description: 'Likely metabolic endotoxemia, consider medical check + gut repair protocol',
                range: '7+ YES'
            };
        }
    }

    showResults() {
        const riskData = this.getRiskLevel(this.score);
        
        // Update score display
        const scoreNumber = document.getElementById('score-number');
        if (scoreNumber) {
            scoreNumber.textContent = this.score;
        }
        
        // Update risk level
        const riskLevel = document.getElementById('risk-level');
        if (riskLevel) {
            const riskTitle = riskLevel.querySelector('.risk-title');
            const riskDescription = riskLevel.querySelector('.risk-description');
            
            if (riskTitle) riskTitle.textContent = riskData.title;
            if (riskDescription) riskDescription.textContent = riskData.description;
        }
        
        // Apply risk level styling
        const scoreDisplay = document.getElementById('score-display');
        if (scoreDisplay) {
            scoreDisplay.className = `score-display ${riskData.level}`;
        }
        
        // Animate score counter
        this.animateScore();
        
        // Show results screen
        this.showScreen('results-screen');
    }

    animateScore() {
        const scoreElement = document.getElementById('score-number');
        if (!scoreElement) return;
        
        let currentScore = 0;
        const targetScore = this.score;
        const duration = 1000;
        const steps = 20;
        const increment = targetScore / steps;
        const stepDuration = duration / steps;

        const timer = setInterval(() => {
            currentScore += increment;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(timer);
            }
            scoreElement.textContent = Math.floor(currentScore);
        }, stepDuration);
    }

    shareResults() {
        // Show share modal
        this.showModal();
        
        // Try to use Web Share API if available
        if (navigator.share && navigator.canShare) {
            const shareData = {
                title: 'My Metabolic Endotoxemia Assessment Results',
                text: `I just completed the Metabolic Endotoxemia Self-Check Quiz by Gut Fixing Lab. My score: ${this.score}/10`,
                url: window.location.href
            };
            
            if (navigator.canShare(shareData)) {
                navigator.share(shareData).catch(console.error);
            }
        }
    }

    followInstagram() {
        // Open Instagram profile
        window.open('https://instagram.com/gutfixinglab', '_blank');
    }

    bookConsultation() {
        // This would typically open a booking link
        alert('Please visit our Instagram @gutfixinglab and check the link in bio to book a consultation with Dr. Arim!');
    }

    showModal() {
        const modal = document.getElementById('share-modal');
        if (modal) {
            modal.classList.remove('hidden');
            
            // Close modal when clicking outside
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }
    }

    closeModal() {
        const modal = document.getElementById('share-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    handleKeydown(e) {
        const quizScreen = document.getElementById('quiz-screen');
        if (quizScreen && quizScreen.classList.contains('active')) {
            if (e.key === '1' || e.key === 'y' || e.key === 'Y') {
                this.selectAnswer(true);
            } else if (e.key === '2' || e.key === 'n' || e.key === 'N') {
                this.selectAnswer(false);
            }
        }
        
        // Close modal with Escape key
        if (e.key === 'Escape') {
            this.closeModal();
        }
    }

    restart() {
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.showScreen('welcome-screen');
    }
}

// Global quiz instance
let quiz = null;

// Initialize quiz when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    quiz = new MetabolicEndotoxemiaQuiz();
    
    // Add page loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);

    // Add interactive effects to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        btn.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(1px)';
        });
        
        btn.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-1px)';
        });
    });
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
});

// Online/offline status
window.addEventListener('online', () => {
    console.log('App is online');
});

window.addEventListener('offline', () => {
    console.log('App is offline');
});