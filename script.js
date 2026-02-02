// Initialize floating hearts
function createFloatingHearts() {
    const heartsContainer = document.querySelectorAll('.hearts-container');
    heartsContainer.forEach(container => {
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = '❤️';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 15 + 's';
            heart.style.animationDuration = (10 + Math.random() * 10) + 's';
            container.appendChild(heart);
        }
    });
}

// Page navigation
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    setTimeout(() => {
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    }, 300);
}

// Landing page tricky buttons
let clickCount = 0;
let countdownInterval;

document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    
    // Make buttons dodge cursor
    yesBtn.addEventListener('mouseenter', function() {
        if (clickCount < 2) {
            const rect = yesBtn.getBoundingClientRect();
            const container = yesBtn.parentElement;
            const containerRect = container.getBoundingClientRect();
            
            // Calculate random position within button container
            const maxX = containerRect.width - rect.width;
            const maxY = containerRect.height - rect.height;
            
            yesBtn.style.position = 'relative';
            yesBtn.style.left = (Math.random() * maxX - rect.left + containerRect.left) + 'px';
            yesBtn.style.top = (Math.random() * maxY - rect.top + containerRect.top) + 'px';
            yesBtn.style.transition = 'all 0.3s ease';
        }
    });
    
    // "No" button secretly leads forward
    noBtn.addEventListener('click', function() {
        clickCount++;
        if (clickCount === 1) {
            showPage('confusion-1');
        }
    });
    
    // "Yes" button also leads forward but after some confusion
    yesBtn.addEventListener('click', function() {
        clickCount++;
        if (clickCount >= 2) {
            showPage('confusion-1');
        } else {
            // Swap button positions
            const container = yesBtn.parentElement;
            const buttons = Array.from(container.children);
            buttons.reverse();
            buttons.forEach(btn => container.appendChild(btn));
        }
    });
});

// Confusion phases
function showConfusion2() {
    showPage('confusion-2');
    
    // Fake countdown that resets
    let count = 3;
    const countdownEl = document.getElementById('countdown');
    
    countdownInterval = setInterval(() => {
        countdownEl.textContent = count;
        count--;
        if (count < 0) {
            count = 3;
        }
    }, 1000);
}

function showConfusion3() {
    clearInterval(countdownInterval);
    showPage('confusion-3');
}

function showQuiz() {
    currentQuizIndex = 0;
    updateQuiz();
    showPage('quiz');
}

// Quiz functionality
const quizQuestions = [
    {
        question: "What's the cutest thing about puzzles?",
        options: ["They make you think", "They're confusing", "The journey matters"],
        correct: 2
    },
    {
        question: "What makes you smile the most?",
        options: ["Sunny days", "Unexpected surprises", "Both"],
        correct: 1
    },
    {
        question: "Ready for the next step?",
        options: ["Yes!", "Maybe", "I'm curious"],
        correct: 2
    }
];

let currentQuizIndex = 0;

function quizAnswer(optionIndex) {
    const question = quizQuestions[currentQuizIndex];
    const quizContainer = document.getElementById('quiz-container');
    
    // Remove previous feedback
    const oldFeedback = quizContainer.querySelector('p:not(#quiz-question)');
    if (oldFeedback) oldFeedback.remove();
    
    // Show feedback
    const feedback = document.createElement('p');
    feedback.style.marginTop = '1rem';
    feedback.style.color = '#d63384';
    feedback.style.fontSize = '1.2rem';
    feedback.textContent = '✨ Exactly! ✨';
    quizContainer.appendChild(feedback);
    
    // Move to next question or next section
    setTimeout(() => {
        currentQuizIndex++;
        if (currentQuizIndex < quizQuestions.length) {
            updateQuiz();
        } else {
            showPage('heart-animation');
        }
    }, 1500);
}

function updateQuiz() {
    const question = quizQuestions[currentQuizIndex];
    const quizContainer = document.getElementById('quiz-container');
    
    // Clear previous feedback
    const oldFeedback = quizContainer.querySelector('p:not(#quiz-question)');
    if (oldFeedback) oldFeedback.remove();
    
    document.getElementById('quiz-question').textContent = question.question;
    
    const options = document.querySelectorAll('.quiz-btn');
    options.forEach((btn, index) => {
        if (index < question.options.length) {
            btn.textContent = question.options[index];
            btn.style.display = 'block';
            btn.onclick = () => quizAnswer(index);
        } else {
            btn.style.display = 'none';
        }
    });
}

// Heart animation
function breakHeart() {
    const heart = document.getElementById('animated-heart');
    heart.classList.add('heart-broken');
    
    setTimeout(() => {
        heart.classList.remove('heart-broken');
        heart.textContent = '💖';
        heart.style.animation = 'float 2s ease-in-out infinite';
        
        setTimeout(() => {
            showPage('confusion-slider');
        }, 2000);
    }, 1500);
}

// Build-up messages
function showBuildUp() {
    showPage('build-up');
    
    const messages = document.querySelectorAll('.build-up-text');
    messages.forEach((msg, index) => {
        setTimeout(() => {
            msg.style.animationDelay = '0s';
            msg.classList.add('fade-in-delay');
        }, index * 2000);
    });
    
    // After all messages, show confession
    setTimeout(() => {
        showPage('confession');
        createHeartExplosion();
    }, messages.length * 2000 + 1000);
}

// Heart explosion animation
function createHeartExplosion() {
    const explosionContainer = document.getElementById('heart-explosion');
    explosionContainer.innerHTML = '';
    
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const hearts = ['❤️', '💖', '💕', '💗', '💓', '💝', '💘', '💞'];
    
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        const angle = (Math.PI * 2 * i) / 50;
        const distance = 200 + Math.random() * 300;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        heart.style.animationDelay = (Math.random() * 0.5) + 's';
        
        explosionContainer.appendChild(heart);
    }
    
    // Remove hearts after animation
    setTimeout(() => {
        explosionContainer.innerHTML = '';
    }, 3000);
}

// Final confession buttons
document.addEventListener('DOMContentLoaded', function() {
    const finalYes = document.getElementById('final-yes');
    const finalNo = document.getElementById('final-no');
    
    if (finalYes) {
        finalYes.addEventListener('click', function() {
            createHeartExplosion();
            setTimeout(() => {
                alert('Yay! ❤️ This made me so happy! *hugs*');
            }, 500);
        });
    }
    
    if (finalNo) {
        finalNo.addEventListener('mouseenter', function() {
            // Make "No" button tricky too
            const rect = finalNo.getBoundingClientRect();
            const maxX = window.innerWidth - rect.width;
            const maxY = window.innerHeight - rect.height;
            
            finalNo.style.position = 'fixed';
            finalNo.style.left = Math.random() * maxX + 'px';
            finalNo.style.top = Math.random() * maxY + 'px';
        });
        
        finalNo.addEventListener('click', function() {
            // Even clicking "No" leads to yes
            createHeartExplosion();
            setTimeout(() => {
                alert('I knew you\'d say yes! ❤️ *hugs*');
            }, 500);
        });
    }
});

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';
