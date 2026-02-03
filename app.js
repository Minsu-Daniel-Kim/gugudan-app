// 탭 전환
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
    });
});

// 학습 모드 - 구구단 표시
function displayTable(dan) {
    const display = document.getElementById('table-display');
    
    if (dan === 'all') {
        let html = '';
        for (let d = 2; d <= 9; d++) {
            html += `<div class="dan-section"><h3>${d}단</h3>`;
            for (let i = 1; i <= 9; i++) {
                html += `<div class="row">${d} × ${i} = <span class="result">${d * i}</span></div>`;
            }
            html += '</div>';
        }
        display.innerHTML = html;
    } else {
        let html = `<div class="dan-section"><h3>${dan}단</h3>`;
        for (let i = 1; i <= 9; i++) {
            html += `<div class="row">${dan} × ${i} = <span class="result">${dan * i}</span></div>`;
        }
        html += '</div>';
        display.innerHTML = html;
    }
}

document.querySelectorAll('.dan-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.dan-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        displayTable(btn.dataset.dan);
    });
});

// 퀴즈 모드
let score = 0;
let total = 0;
let streak = 0;
let currentAnswer = 0;
let quizActive = false;

const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');
const streakEl = document.getElementById('streak');
const feedbackEl = document.getElementById('feedback');
const startBtn = document.getElementById('start-btn');
const submitBtn = document.getElementById('submit-btn');

function generateQuestion() {
    const a = Math.floor(Math.random() * 8) + 2; // 2-9
    const b = Math.floor(Math.random() * 9) + 1; // 1-9
    currentAnswer = a * b;
    questionEl.textContent = `${a} × ${b} = ?`;
    answerEl.value = '';
    answerEl.focus();
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
}

function checkAnswer() {
    const userAnswer = parseInt(answerEl.value);
    total++;
    totalEl.textContent = total;
    
    if (userAnswer === currentAnswer) {
        score++;
        streak++;
        scoreEl.textContent = score;
        streakEl.textContent = streak;
        feedbackEl.textContent = getCorrectMessage();
        feedbackEl.className = 'feedback correct';
    } else {
        streak = 0;
        streakEl.textContent = streak;
        feedbackEl.textContent = `❌ 틀렸어요! 정답은 ${currentAnswer}`;
        feedbackEl.className = 'feedback wrong';
    }
    
    setTimeout(generateQuestion, 1500);
}

function getCorrectMessage() {
    const messages = [
        '✅ 정답! 👏',
        '✅ 훌륭해요! 🎉',
        '✅ 맞았어요! ⭐',
        '✅ 천재인가요? 🧠',
        '✅ 완벽해요! 💯'
    ];
    
    if (streak >= 10) {
        return '🔥 10연속 정답! 구구단 마스터! 🏆';
    } else if (streak >= 5) {
        return '🔥 5연속 정답! 대단해요! 🌟';
    }
    
    return messages[Math.floor(Math.random() * messages.length)];
}

startBtn.addEventListener('click', () => {
    quizActive = true;
    score = 0;
    total = 0;
    streak = 0;
    scoreEl.textContent = score;
    totalEl.textContent = total;
    streakEl.textContent = streak;
    
    answerEl.disabled = false;
    submitBtn.disabled = false;
    startBtn.textContent = '🔄 다시 시작';
    
    generateQuestion();
});

submitBtn.addEventListener('click', checkAnswer);

answerEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && quizActive && answerEl.value) {
        checkAnswer();
    }
});

// 초기 표시
displayTable(2);
