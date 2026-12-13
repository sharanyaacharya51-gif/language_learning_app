
/* ==================================
   LINGOLEARN - LANGUAGE LEARNING APP
================================== */

// Vocabulary for four languages
const vocabulary = {
    Spanish: [
        { word: "Hola", meaning: "Hello", pronunciation: "OH-lah" },
        { word: "Gracias", meaning: "Thank you", pronunciation: "GRAH-see-ahs" },
        { word: "Amigo", meaning: "Friend", pronunciation: "ah-MEE-goh" },
        { word: "Buenos días", meaning: "Good morning", pronunciation: "BWEH-nos DEE-ahs" },
        { word: "Agua", meaning: "Water", pronunciation: "AH-gwah" },
        { word: "Por favor", meaning: "Please", pronunciation: "por fah-VOR" },
        { word: "Adiós", meaning: "Goodbye", pronunciation: "ah-dee-OHS" }
    ],

    French: [
        { word: "Bonjour", meaning: "Hello", pronunciation: "bohn-ZHOOR" },
        { word: "Merci", meaning: "Thank you", pronunciation: "mehr-SEE" },
        { word: "Ami", meaning: "Friend", pronunciation: "ah-MEE" },
        { word: "Bonjour", meaning: "Good morning", pronunciation: "bohn-ZHOOR" },
        { word: "Eau", meaning: "Water", pronunciation: "OH" },
        { word: "S'il vous plaît", meaning: "Please", pronunciation: "seel voo PLEH" },
        { word: "Au revoir", meaning: "Goodbye", pronunciation: "oh ruh-VWAHR" }
    ],

    German: [
        { word: "Hallo", meaning: "Hello", pronunciation: "HAH-loh" },
        { word: "Danke", meaning: "Thank you", pronunciation: "DAHN-kuh" },
        { word: "Freund", meaning: "Friend", pronunciation: "froynt" },
        { word: "Guten Morgen", meaning: "Good morning", pronunciation: "GOO-ten MOR-gen" },
        { word: "Wasser", meaning: "Water", pronunciation: "VAH-ser" },
        { word: "Bitte", meaning: "Please", pronunciation: "BIT-tuh" },
        { word: "Auf Wiedersehen", meaning: "Goodbye", pronunciation: "owf VEE-der-zayn" }
    ],

    Japanese: [
        { word: "こんにちは", meaning: "Hello", pronunciation: "Konnichiwa" },
        { word: "ありがとう", meaning: "Thank you", pronunciation: "Arigatou" },
        { word: "友達", meaning: "Friend", pronunciation: "Tomodachi" },
        { word: "おはよう", meaning: "Good morning", pronunciation: "Ohayou" },
        { word: "水", meaning: "Water", pronunciation: "Mizu" },
        { word: "お願いします", meaning: "Please", pronunciation: "Onegaishimasu" },
        { word: "さようなら", meaning: "Goodbye", pronunciation: "Sayounara" }
    ]
};

// Speech language codes
const languageCodes = {
    Spanish: "es-ES",
    French: "fr-FR",
    German: "de-DE",
    Japanese: "ja-JP"
};

// Quiz questions for each language
const quizQuestions = {
    Spanish: [
        {
            question: "What does 'Hola' mean?",
            options: ["Goodbye", "Hello", "Thank you"],
            answer: "Hello"
        },
        {
            question: "What does 'Gracias' mean?",
            options: ["Please", "Friend", "Thank you"],
            answer: "Thank you"
        },
        {
            question: "What does 'Agua' mean?",
            options: ["Water", "Food", "Book"],
            answer: "Water"
        }
    ],

    French: [
        {
            question: "What does 'Bonjour' mean?",
            options: ["Hello", "Goodbye", "Water"],
            answer: "Hello"
        },
        {
            question: "What does 'Merci' mean?",
            options: ["Friend", "Thank you", "Please"],
            answer: "Thank you"
        },
        {
            question: "What does 'Eau' mean?",
            options: ["Food", "Water", "Book"],
            answer: "Water"
        }
    ],

    German: [
        {
            question: "What does 'Hallo' mean?",
            options: ["Hello", "Goodbye", "Please"],
            answer: "Hello"
        },
        {
            question: "What does 'Danke' mean?",
            options: ["Friend", "Thank you", "Water"],
            answer: "Thank you"
        },
        {
            question: "What does 'Wasser' mean?",
            options: ["Food", "Book", "Water"],
            answer: "Water"
        }
    ],

    Japanese: [
        {
            question: "What does 'こんにちは' mean?",
            options: ["Hello", "Goodbye", "Thank you"],
            answer: "Hello"
        },
        {
            question: "What does 'ありがとう' mean?",
            options: ["Please", "Thank you", "Friend"],
            answer: "Thank you"
        },
        {
            question: "What does '水' mean?",
            options: ["Water", "Food", "Book"],
            answer: "Water"
        }
    ]
};

// ==================================
// LOCAL STORAGE DATA
// ==================================

const DAILY_GOAL = 5;

let currentLanguage = "Spanish";
let currentIndex = 0;
let currentQuestion = 0;
let questionScore = 0;
let quizFinished = false;

let learnedWords =
    Number(localStorage.getItem("learnedWords")) || 0;

let quizScore =
    Number(localStorage.getItem("quizScore")) || 0;

let dailyLearned =
    Number(localStorage.getItem("dailyLearned")) || 0;

let streakCount =
    Number(localStorage.getItem("streakCount")) || 0;

let lastPracticeDate =
    localStorage.getItem("lastPracticeDate") || "";

let dailyDate =
    localStorage.getItem("dailyDate") || "";

// ==================================
// DATE FUNCTIONS
// ==================================

function getToday() {
    const date = new Date();

    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

function getYesterday() {
    const date = new Date();
    date.setDate(date.getDate() - 1);

    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

// ==================================
// VOCABULARY FLASHCARDS
// ==================================

function showWord() {
    const words = vocabulary[currentLanguage];
    const item = words[currentIndex];

    document.getElementById("word").textContent = item.word;

    document.getElementById("translation").textContent =
        item.meaning;

    document.getElementById("pronunciation").textContent =
        "Pronunciation: " + item.pronunciation;
}

// Change language
document.getElementById("languageSelect")
    .addEventListener("change", function () {

        currentLanguage = this.value;
        currentIndex = 0;

        showWord();
        startQuiz();
    });

// Next word
document.getElementById("nextWord")
    .addEventListener("click", function () {

        currentIndex =
            (currentIndex + 1) % vocabulary[currentLanguage].length;

        learnedWords++;

        localStorage.setItem("learnedWords", learnedWords);

        recordDailyPractice();

        showWord();
        updateProgress();
    });

// Listen to pronunciation
document.getElementById("listenBtn")
    .addEventListener("click", function () {

        const item = vocabulary[currentLanguage][currentIndex];

        if (!("speechSynthesis" in window)) {
            alert("Speech is not supported in this browser.");
            return;
        }

        speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(item.word);

        speech.lang = languageCodes[currentLanguage];
        speech.rate = 0.85;

        speechSynthesis.speak(speech);
    });

// ==================================
// DAILY LEARNING STREAK
// ==================================

function recordDailyPractice() {
    const today = getToday();

    // Reset daily word count on a new day
    if (dailyDate !== today) {
        dailyLearned = 0;
        dailyDate = today;

        localStorage.setItem("dailyDate", today);
    }

    // Update streak only once per calendar day
    if (lastPracticeDate !== today) {

        if (lastPracticeDate === getYesterday()) {
            streakCount++;
        } else {
            streakCount = 1;
        }

        lastPracticeDate = today;

        localStorage.setItem("lastPracticeDate", today);
        localStorage.setItem("streakCount", streakCount);
    }

    dailyLearned++;

    localStorage.setItem("dailyLearned", dailyLearned);

    updateDashboard();
}

// ==================================
// QUIZ SYSTEM
// ==================================

function showQuestion() {
    const questions = quizQuestions[currentLanguage];
    const q = questions[currentQuestion];

    document.getElementById("quizNumber").textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("quizFeedback").textContent = "";

    const optionsContainer =
        document.getElementById("options");

    optionsContainer.innerHTML = "";

    q.options.forEach(function (option) {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function () {
            checkAnswer(option);
        });

        optionsContainer.appendChild(button);
    });
}

function startQuiz() {
    currentQuestion = 0;
    questionScore = 0;
    quizFinished = false;

    document.getElementById("restartQuiz").style.display = "none";

    showQuestion();
}

function checkAnswer(selected) {
    if (quizFinished) return;

    const questions = quizQuestions[currentLanguage];
    const correctAnswer = questions[currentQuestion].answer;

    const feedback =
        document.getElementById("quizFeedback");

    // Disable buttons after an answer
    document.querySelectorAll("#options button").forEach(button => {
        button.disabled = true;
    });

    if (selected === correctAnswer) {
        questionScore++;
        quizScore++;

        localStorage.setItem("quizScore", quizScore);

        feedback.textContent = "🎉 Correct answer! Great job!";
        feedback.style.color = "#159957";

    } else {
        feedback.textContent =
            "Not quite! Correct answer: " + correctAnswer;

        feedback.style.color = "#e05270";
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        setTimeout(function () {
            showQuestion();
        }, 900);

    } else {

        quizFinished = true;

        setTimeout(function () {

            document.getElementById("question").textContent =
                "Quiz Completed! 🎉";

            document.getElementById("quizNumber").textContent =
                "Your final result";

            feedback.textContent =
                "You scored " + questionScore +
                " out of " + questions.length + "!";

            document.getElementById("options").innerHTML = "";

            document.getElementById("restartQuiz").style.display =
                "inline-block";

            updateDashboard();

        }, 900);
    }
}

// Restart quiz
document.getElementById("restartQuiz")
    .addEventListener("click", startQuiz);

// ==================================
// DASHBOARD
// ==================================

function updateDashboard() {
    const today = getToday();

    // Display zero daily words if the date has changed
    const todayCount =
        dailyDate === today ? dailyLearned : 0;

    document.getElementById("dailyStreak").textContent =
        streakCount;

    document.getElementById("dailyGoalCount").textContent =
        todayCount;

    document.getElementById("dashboardWords").textContent =
        learnedWords;

    document.getElementById("dashboardScore").textContent =
        quizScore;

    const percentage = Math.min(
        (todayCount / DAILY_GOAL) * 100,
        100
    );

    document.getElementById("dailyGoalBar").style.width =
        percentage + "%";

    document.getElementById("goalMessage").textContent =
        todayCount >= DAILY_GOAL
            ? "🎉 Daily goal completed!"
            : "Only " + (DAILY_GOAL - todayCount) +
              " more words to reach your goal!";

    updateAchievements();
    updateProgress();
}

// ==================================
// ACHIEVEMENTS
// ==================================

function updateAchievements() {
    const badges = [
        { limit: 5, name: "🌱 First 5 Words" },
        { limit: 10, name: "⭐ Word Explorer" },
        { limit: 20, name: "🏆 Vocabulary Star" },
        { limit: 50, name: "👑 Language Champion" }
    ];

    const badgeList = document.getElementById("badgeList");

    badgeList.innerHTML = "";

    badges.forEach(function (badge) {

        const unlocked = learnedWords >= badge.limit;

        const badgeElement = document.createElement("div");

        badgeElement.className =
            unlocked
                ? "achievement-badge"
                : "achievement-badge locked-badge";

        badgeElement.textContent =
            unlocked
                ? badge.name
                : "🔒 " + badge.limit + " Words";

        badgeList.appendChild(badgeElement);
    });
}

// ==================================
// OVERALL PROGRESS
// ==================================

function updateProgress() {
    const percentage = Math.min(
        (learnedWords / 20) * 100,
        100
    );

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("overallProgressText").textContent =
        Math.round(percentage) + "% completed";
}

// ==================================
// RESET PROGRESS
// ==================================

document.getElementById("resetProgress")
    .addEventListener("click", function () {

        const confirmed = confirm(
            "Are you sure you want to reset all your learning progress?"
        );

        if (!confirmed) return;

        const keys = [
            "learnedWords",
            "quizScore",
            "dailyLearned",
            "streakCount",
            "lastPracticeDate",
            "dailyDate"
        ];

        keys.forEach(key => localStorage.removeItem(key));

        learnedWords = 0;
        quizScore = 0;
        dailyLearned = 0;
        streakCount = 0;
        lastPracticeDate = "";
        dailyDate = "";

        currentIndex = 0;

        showWord();
        startQuiz();
        updateDashboard();

        alert("Your learning progress has been reset!");
    });

// ==================================
// INITIALIZE APP
// ==================================

function initializeApp() {
    const today = getToday();

    if (dailyDate !== today) {
        dailyLearned = 0;
    }

    // A streak is no longer current after missing a day
    if (
        lastPracticeDate &&
        lastPracticeDate !== today &&
        lastPracticeDate !== getYesterday()
    ) {
        streakCount = 0;
        localStorage.setItem("streakCount", 0);
    }

    showWord();
    startQuiz();
    updateDashboard();
}

initializeApp();
