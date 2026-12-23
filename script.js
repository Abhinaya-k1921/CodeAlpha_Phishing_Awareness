
// ========================================
// CYBERSAFE - PHISHING AWARENESS PLATFORM
// ========================================


// 1. PHISHING AWARENESS QUIZ

const questions = [
    {
        question: "What is phishing?",
        options: [
            "A type of computer hardware",
            "An attack to steal personal information",
            "A programming language",
            "A computer game"
        ],
        answer: 1
    },
    {
        question: "What should you do with a suspicious email link?",
        options: [
            "Click immediately",
            "Share with friends",
            "Avoid clicking and verify the sender",
            "Enter your password"
        ],
        answer: 2
    },
    {
        question: "What is SMS phishing also called?",
        options: [
            "Smishing",
            "Vishing",
            "Hacking",
            "Spamming"
        ],
        answer: 0
    },
    {
        question: "Which is a warning sign of phishing?",
        options: [
            "A trusted sender",
            "An urgent message asking for your password",
            "A normal greeting",
            "A saved contact"
        ],
        answer: 1
    },
    {
        question: "Should you share your OTP with anyone?",
        options: [
            "Yes",
            "Only with strangers",
            "No",
            "On social media"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const container = document.getElementById("quiz-container");
    const q = questions[currentQuestion];

    container.innerHTML = `
        <h3>Question ${currentQuestion + 1} of ${questions.length}</h3>
        <h3>${q.question}</h3>

        ${q.options.map((option, index) => `
            <button class="option" onclick="checkAnswer(${index})">
                ${option}
            </button>
        `).join("")}

        <p id="feedback"></p>
    `;
}

function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const feedback = document.getElementById("feedback");

    if (selected === q.answer) {
        score++;
        feedback.innerText = "Correct answer!";
    } else {
        feedback.innerText =
            "Incorrect! Correct answer: " + q.options[q.answer];
    }

    document.querySelectorAll("#quiz-container .option")
        .forEach(button => {
            button.disabled = true;
        });

    const nextButton = document.createElement("button");

    nextButton.innerText =
        currentQuestion === questions.length - 1
            ? "View Result"
            : "Next Question";

    nextButton.onclick = nextQuestion;

    document.getElementById("quiz-container")
        .appendChild(nextButton);
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-container").innerHTML = `
        <h2>Quiz Completed!</h2>

        <h3>Your Score: ${score} / ${questions.length}</h3>

        <p>
            ${score >= 3
                ? "Great job! You understand phishing awareness."
                : "Keep learning and try again!"}
        </p>

        <button onclick="startQuiz()">Try Again</button>
    `;
}


// 2. INTERACTIVE PHISHING DETECTION CHALLENGE

const scenarios = [
    {
        title: "Urgent Bank Account Alert",
        sender: "bank-alert@secure-example.net",
        message: "Your account will be blocked today! Click this unknown link and enter your password immediately to restore access.",
        answer: "phishing",
        reason: "Urgent threats, an unfamiliar sender and a request for your password are major phishing warning signs."
    },
    {
        title: "Monthly Newsletter",
        sender: "newsletter@example.org",
        message: "Hello! Your monthly newsletter is ready. You can read it through the publication's official website.",
        answer: "legitimate",
        reason: "This example has no urgent threat or request for sensitive information. Still, verify the sender before trusting it."
    },
    {
        title: "Lottery Prize Message",
        sender: "unknown-number",
        message: "Congratulations! You won a huge cash prize. Pay a small processing fee now to claim your reward.",
        answer: "phishing",
        reason: "Unexpected prizes and requests for advance payments are common scam indicators."
    },
    {
        title: "Scheduled College Meeting",
        sender: "faculty@example.edu",
        message: "Reminder: Your scheduled college meeting is tomorrow. Please check the notice on your college's official portal.",
        answer: "legitimate",
        reason: "This is a routine notification without suspicious urgency or a request for confidential information. Verify the sender independently."
    },
    {
        title: "OTP Verification Request",
        sender: "support-team@unknown-mail.com",
        message: "Your account needs verification. Reply to this message with your OTP and password immediately.",
        answer: "phishing",
        reason: "Legitimate services should never ask you to disclose your OTP or password through a message."
    }
];

let scenarioIndex = 0;
let challengeScore = 0;
let challengeAnswered = false;

function startChallenge() {
    scenarioIndex = 0;
    challengeScore = 0;
    challengeAnswered = false;

    document.getElementById("challenge-result").innerHTML = "";

    document.querySelector(".challenge-box").style.display = "block";

    showScenario();
}

function showScenario() {
    const s = scenarios[scenarioIndex];

    document.getElementById("challenge-progress").innerText =
        `Scenario ${scenarioIndex + 1} / ${scenarios.length}`;

    document.getElementById("scenario-title").innerText = s.title;

    document.getElementById("scenario-sender").innerText =
        "From: " + s.sender;

    document.getElementById("scenario-message").innerText = s.message;

    document.getElementById("scenario-feedback").innerHTML = "";

    document.getElementById("scenario-next").hidden = true;

    document.querySelectorAll(".challenge-options button")
        .forEach(button => {
            button.disabled = false;
        });

    challengeAnswered = false;
}

function checkScenario(choice) {
    if (challengeAnswered) return;

    challengeAnswered = true;

    const s = scenarios[scenarioIndex];
    const correct = choice === s.answer;

    if (correct) {
        challengeScore++;
    }

    document.getElementById("scenario-feedback").innerHTML = `
        <div class="${correct ? "correct-feedback" : "wrong-feedback"}">

            <h3>
                ${correct ? "✓ Correct Answer!" : "✕ Incorrect Answer"}
            </h3>

            <p>
                <b>Correct classification:</b>
                ${s.answer.toUpperCase()}
            </p>

            <p>${s.reason}</p>

        </div>
    `;

    document.querySelectorAll(".challenge-options button")
        .forEach(button => {
            button.disabled = true;
        });

    const next = document.getElementById("scenario-next");

    next.hidden = false;

    next.innerText =
        scenarioIndex === scenarios.length - 1
            ? "View Final Result →"
            : "Next Scenario →";
}

function nextScenario() {
    scenarioIndex++;

    if (scenarioIndex < scenarios.length) {
        showScenario();
    } else {
        showChallengeResult();
    }
}

function showChallengeResult() {
    document.querySelector(".challenge-box").style.display = "none";

    const percentage = Math.round(
        (challengeScore / scenarios.length) * 100
    );

    document.getElementById("challenge-result").innerHTML = `
        <div class="challenge-final">

            <h2>Challenge Completed!</h2>

            <div class="score-circle">
                ${percentage}%
            </div>

            <h3>
                ${challengeScore} / ${scenarios.length} Correct
            </h3>

            <p>
                ${percentage >= 80
                    ? "Excellent! You have a strong understanding of phishing indicators."
                    : "Good effort! Keep practising to improve your phishing awareness."}
            </p>

            <button onclick="startChallenge()">
                Try Again
            </button>

        </div>
    `;
}
