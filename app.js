// Voice Module - Text-to-Speech Audio Feedback
const voiceModule = {
    synth: window.speechSynthesis,
    isEnabled: true,
    welcomeMessage: function() {
        if (!this.isEnabled) return;
        const messages = ["Hello Venba! Welcome to Monster Math! Click the continue button to start solving fun math problems!"]
        this.speak(messages[0])
    },


    playSuccessCheer: function() {
        if (!this.isEnabled) return;

        const cheerMessages = [
            "Excellent! You got it right!",
            "Fantastic job! Way to go!",
            "Wonderful! Keep it up!",
            "Amazing! You're doing great!",
            "Incredible! Super smart!",
            "Perfect! That's correct!",
            "Yay! Correct answer!",
            "Bravo! You nailed it!"
        ];

        const randomCheer = cheerMessages[Math.floor(Math.random() * cheerMessages.length)];
        this.speak(randomCheer, 'success');
    },

    playWrongAnswer: function() {
        if (!this.isEnabled) return;

        const encouragingMessages = [
            "Not quite right, but keep trying!",
            "Good effort! Try again!",
            "Close one! You can do it!",
            "Don't give up! Try once more!",
            "Let's try again! You've got this!",
            "Almost there! Give it another shot!"
        ];

        const randomMessage = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
        this.speak(randomMessage, 'wrong');
    },

    speak: function(text, type = 'normal') {
        // Cancel any ongoing speech
        this.synth.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        if (type === 'success') {
            utterance.pitch = 1.3;
            utterance.rate = 0.95;
        } else if (type === 'wrong') {
            utterance.pitch = 1.0;
            utterance.rate = 0.9;
        }

        utterance.volume = 0.5;

        // Set to female voice
        const voices = this.synth.getVoices();
        const femaleVoice = voices.find(voice => voice.name.includes('Female') || voice.name.includes('woman') || voice.name.includes('female'));
        if (femaleVoice) {
            utterance.voice = femaleVoice;
        } else if (voices.length > 0) {
            // Fallback to a voice with higher pitch characteristics
            utterance.voice = voices[1] || voices[0];
        }

        this.synth.speak(utterance);
    },

    toggleVoice: function() {
        this.isEnabled = !this.isEnabled;
        return this.isEnabled;
    }
};

// Game Configuration and State
const gameState = {
    points: 0,
    level: 1,
    difficulty: 'easy',
    currentProblem: null,
    gameActive: false,
    questionsAnswered: 0,
    correctAnswers: 0
};

// Problem Generator
const problemGenerator = {
    easy: [
        () => {
            const a = Math.floor(Math.random() * 10) + 1;
            const b = Math.floor(Math.random() * 10) + 1;
            return { question: `${a} + ${b} = ?`, answer: a + b, type: 'addition' };
        },
        () => {
            const a = Math.floor(Math.random() * 10) + 1;
            const b = Math.floor(Math.random() * a);
            return { question: `${a} - ${b} = ?`, answer: a - b, type: 'subtraction' };
        }
    ],
    medium: [
        () => {
            const a = Math.floor(Math.random() * 100) + 10;
            const b = Math.floor(Math.random() * 100) + 10;
            return { question: `${a} + ${b} = ?`, answer: a + b, type: 'addition' };
        },
        () => {
            const a = Math.floor(Math.random() * 100) + 50;
            const b = Math.floor(Math.random() * a);
            return { question: `${a} - ${b} = ?`, answer: a - b, type: 'subtraction' };
        },
        () => {
            const a = Math.floor(Math.random() * 20) + 1;
            const b = Math.floor(Math.random() * 20) + 1;
            return { question: `${a} × ${b} = ?`, answer: a * b, type: 'multiplication' };
        },
        () => {
            const a = Math.floor(Math.random() * 10) + 2;
            const b = Math.floor(Math.random() * a) + 1;
            const quotient = Math.floor(a / b);
            const dividend = quotient * b;
            return { question: `${dividend} ÷ ${b} = ?`, answer: quotient, type: 'division' };
        },
        () => {
            const numerator = Math.floor(Math.random() * 8) + 1;
            const denominator = Math.floor(Math.random() * 8) + 2;
            const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
            const divisor = gcd(numerator, denominator);
            return {
                question: `Simplify: ${numerator}/${denominator} = ?/?`,
                answer: `${numerator / divisor}/${denominator / divisor}`,
                type: 'fraction'
            };
        }
    ],
    hard: [
        () => {
            const a = Math.floor(Math.random() * 100) + 1;
            const b = Math.floor(Math.random() * 100) + 1;
            const c = Math.floor(Math.random() * 100) + 1;
            return { question: `${a} + ${b} - ${c} = ?`, answer: a + b - c, type: 'mixed' };
        },
        () => {
            const a = Math.floor(Math.random() * 20) + 1;
            const b = Math.floor(Math.random() * 20) + 1;
            const c = Math.floor(Math.random() * 20) + 1;
            return { question: `${a} × ${b} - ${c} = ?`, answer: a * b - c, type: 'mixed' };
        },
        () => {
            const a = Math.floor(Math.random() * 12) + 1;
            const b = Math.floor(Math.random() * 12) + 1;
            const c = Math.floor(Math.random() * 12) + 1;
            return { question: `${a} × ${b} ÷ ${c} = ?`, answer: Math.round((a * b) / c * 100) / 100, type: 'mixed' };
        },
        () => {
            const side1 = Math.floor(Math.random() * 10) + 1;
            const side2 = Math.floor(Math.random() * 10) + 1;
            const area = side1 * side2;
            return { question: `Rectangle area: length=${side1}, width=${side2}. Area=?`, answer: area, type: 'geometry' };
        },
        () => {
            const num1 = Math.floor(Math.random() * 5) + 1;
            const den1 = Math.floor(Math.random() * 8) + 2;
            const num2 = Math.floor(Math.random() * 5) + 1;
            const den2 = Math.floor(Math.random() * 8) + 2;
            const resultNum = num1 * den2 + num2 * den1;
            const resultDen = den1 * den2;
            const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
            const divisor = gcd(resultNum, resultDen);
            return {
                question: `${num1}/${den1} + ${num2}/${den2} = ?/?`,
                answer: `${resultNum / divisor}/${resultDen / divisor}`,
                type: 'fraction'
            };
        }
    ]
};

// Monster Graphics using PixiJS
class MonsterCharacter {
    constructor(app) {
        this.app = app;
        this.container = new PIXI.Container();
        this.app.stage.addChild(this.container);
        this.isHappy = true;
        this.animationTimer = 0;
        this.draw();
    }

    draw() {
        this.container.removeChildren();

        // Body
        const body = new PIXI.Graphics();
        body.beginFill(0x4CAF50);
        body.drawCircle(0, 0, 60);
        body.endFill();
        this.container.addChild(body);

        // Head
        const head = new PIXI.Graphics();
        head.beginFill(0x66BB6A);
        head.drawCircle(0, -80, 50);
        head.endFill();
        this.container.addChild(head);

        // Eyes
        const eyeLeft = new PIXI.Graphics();
        eyeLeft.beginFill(0xFFFFFF);
        eyeLeft.drawCircle(-20, -95, 12);
        eyeLeft.endFill();
        this.container.addChild(eyeLeft);

        const eyeRight = new PIXI.Graphics();
        eyeRight.beginFill(0xFFFFFF);
        eyeRight.drawCircle(20, -95, 12);
        eyeRight.endFill();
        this.container.addChild(eyeRight);

        // Pupils
        const pupilLeft = new PIXI.Graphics();
        pupilLeft.beginFill(0x000000);
        pupilLeft.drawCircle(-20, -95, 6);
        pupilLeft.endFill();
        this.container.addChild(pupilLeft);

        const pupilRight = new PIXI.Graphics();
        pupilRight.beginFill(0x000000);
        pupilRight.drawCircle(20, -95, 6);
        pupilRight.endFill();
        this.container.addChild(pupilRight);

        // Mouth
        if (this.isHappy) {
            const mouth = new PIXI.Graphics();
            mouth.lineStyle(3, 0x000000);
            mouth.arc(0, -55, 20, Math.PI, 0, true);
            this.container.addChild(mouth);
        } else {
            const mouth = new PIXI.Graphics();
            mouth.lineStyle(3, 0x000000);
            mouth.moveTo(-20, -50);
            mouth.lineTo(20, -50);
            this.container.addChild(mouth);
        }

        // Horns
        const hornLeft = new PIXI.Graphics();
        hornLeft.lineStyle(4, 0xFF6B6B);
        hornLeft.moveTo(-25, -135);
        hornLeft.lineTo(-40, -160);
        this.container.addChild(hornLeft);

        const hornRight = new PIXI.Graphics();
        hornRight.lineStyle(4, 0xFF6B6B);
        hornRight.moveTo(25, -135);
        hornRight.lineTo(40, -160);
        this.container.addChild(hornRight);

        // Arms
        const armLeft = new PIXI.Graphics();
        armLeft.lineStyle(8, 0x4CAF50);
        armLeft.moveTo(-55, -20);
        armLeft.lineTo(-100, 0);
        this.container.addChild(armLeft);

        const armRight = new PIXI.Graphics();
        armRight.lineStyle(8, 0x4CAF50);
        armRight.moveTo(55, -20);
        armRight.lineTo(100, 0);
        this.container.addChild(armRight);

        // Legs
        const legLeft = new PIXI.Graphics();
        legLeft.beginFill(0x2E7D32);
        legLeft.drawRect(-30, 50, 20, 50);
        legLeft.endFill();
        this.container.addChild(legLeft);

        const legRight = new PIXI.Graphics();
        legRight.beginFill(0x2E7D32);
        legRight.drawRect(10, 50, 20, 50);
        legRight.endFill();
        this.container.addChild(legRight);

        this.container.x = this.app.screen.width / 2;
        this.container.y = this.app.screen.height / 2;
    }

    celebrate() {
        this.isHappy = true;
        this.draw();
        this.container.scale.y = 1.1;
        this.animationTimer = 20;
    }

    sad() {
        this.isHappy = false;
        this.draw();
        this.container.scale.x = 0.95;
        this.animationTimer = 15;
    }

    update() {
        if (this.animationTimer > 0) {
            this.animationTimer--;
            if (this.animationTimer === 0) {
                this.container.scale.y = 1;
                this.container.scale.x = 1;
                this.isHappy = true;
                this.draw();
            }
        }
    }

    onClick() {
        if (gameState.gameActive && !gameState.currentProblem) {
            this.generateProblem();
            this.celebrate();
        }
    }

    generateProblem() {
        const difficulty = gameState.difficulty;
        const problems = problemGenerator[difficulty];
        const randomProblem = problems[Math.floor(Math.random() * problems.length)];
        gameState.currentProblem = randomProblem();
        showQuiz();
    }
}

let monster;
let app;

// Initialize PixiJS Application
function initializeApp() {
    const container = document.getElementById('canvas-container');
    app = new PIXI.Application({
        width: container.clientWidth,
        height: container.clientHeight,
        backgroundColor: 0xE0F6FF,
        antialias: true
    });
    container.innerHTML = '';
    container.appendChild(app.view);

    monster = new MonsterCharacter(app);

    app.stage.interactive = true;
    app.stage.on('pointerdown', () => {
        const bounds = monster.container.getBounds();
        const mousePos = app.renderer.plugins.interaction.mouse.global;
        if (bounds.contains(mousePos.x, mousePos.y)) {
            monster.onClick();
        }
    });

    app.ticker.add(() => {
        monster.update();
    });

    window.addEventListener('resize', resizeApp);
}

function resizeApp() {
    const container = document.getElementById('canvas-container');
    if (app) {
        app.renderer.resize(container.clientWidth, container.clientHeight);
        if (monster) {
            monster.container.x = app.screen.width / 2;
            monster.container.y = app.screen.height / 2;
        }
    }
}

// Quiz Functions
function showQuiz() {
    document.getElementById('quiz-container').style.display = 'block';
    document.getElementById('quiz-question').textContent = gameState.currentProblem.question;
    document.getElementById('answer-input').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('answer-input').focus();
}

function hideQuiz() {
    document.getElementById('quiz-container').style.display = 'none';
}

function checkAnswer() {
    const userAnswer = document.getElementById('answer-input').value.trim();
    const correctAnswer = String(gameState.currentProblem.answer);
    const feedbackEl = document.getElementById('feedback');

    if (userAnswer === correctAnswer) {
        feedbackEl.textContent = '🎉 Correct! Great job! 🎉';
        feedbackEl.className = 'feedback-correct';
        gameState.points += 10;
        gameState.correctAnswers++;
        monster.celebrate();
        voiceModule.playSuccessCheer();
        gameState.level = Math.floor(gameState.correctAnswers / 5) + 1;
    } else {
        feedbackEl.textContent = `❌ Not quite! The answer is ${correctAnswer}. Try again!`;
        feedbackEl.className = 'feedback-incorrect';
        monster.sad();
        voiceModule.playWrongAnswer();
    }

    gameState.questionsAnswered++;
    updateStats();

    // setTimeout(() => {
    //     gameState.currentProblem = null;
    //     hideQuiz();
    // }, 2000);
}

function updateStats() {
    document.getElementById('points').textContent = gameState.points;
    document.getElementById('level').textContent = gameState.level;
}

// Event Listeners
document.getElementById('start-btn').addEventListener('click', () => {
    gameState.gameActive = true;
    document.getElementById('start-btn').style.display = 'none';
    document.getElementById('continue-btn').style.display = 'inline-block';
    voiceModule.welcomeMessage()
});

document.getElementById('continue-btn').addEventListener('click', () => {
    if (monster && gameState.gameActive) {
        monster.generateProblem();
        monster.celebrate();
    }
});

document.getElementById('level-btn').addEventListener('click', () => {
    document.getElementById('level-selector').style.display = 'block';
});

document.getElementById('close-levels').addEventListener('click', () => {
    document.getElementById('level-selector').style.display = 'none';
});

document.querySelectorAll('.level-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
        gameState.difficulty = e.target.dataset.level;
        gameState.gameActive = true;
        document.getElementById('level-selector').style.display = 'none';
        document.getElementById('start-btn').style.display = 'none';
        document.getElementById('continue-btn').style.display = 'inline-block';
        if (monster) {
            monster.celebrate();
        }
    });
});

document.getElementById('submit-btn').addEventListener('click', checkAnswer);

document.getElementById('answer-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

document.getElementById('voice-toggle').addEventListener('click', () => {
    const voiceBtn = document.getElementById('voice-toggle');
    const isEnabled = voiceModule.toggleVoice();

    if (isEnabled) {
        voiceBtn.textContent = '🔊 Voice ON';
        voiceBtn.classList.remove('voice-off');
    } else {
        voiceBtn.textContent = '🔇 Voice OFF';
        voiceBtn.classList.add('voice-off');
    }
});

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    updateStats();
});

