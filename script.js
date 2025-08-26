const questions = [
    {
        question: "What is my favourite colour?",
        answers: [
            {text: "Red", correct: false},
            {text: "Blue", correct: true},
            {text: "Green", correct: false},
            {text: "Yellow", correct: false},
        ]
    },
    {
        question: "What is my middle name",
        answers: [
            {text: "Ogechukwu", correct: true},
            {text: "Ogechkwu", correct: false},
            {text: "Adebayo", correct: false},
            {text: "Abiloa", correct: false},
        ]
    },
    {
        question: "Am I more of a morning person or a night owl",
        answers: [
            {text: "Morning", correct: false},
            {text: "Night Owl", correct: false},
            {text: "Both", correct: true},
            {text: "Neither", correct: false},
        ]
    },
    {
        question: "What is my favourite hobby?",
        answers: [
            {text: "Reading books", correct: false},
            {text: "Coding", correct: false},
            {text: "Gym", correct: false},
            {text: "Football", correct: true},
        ]
    },
    {
        question: "What kind of holiday do I like?",
        answers: [
            {text: "Relaxation", correct: false},
            {text: "Adventure", correct: false},
            {text: "Cultural", correct: false},
            {text: "Exploration", correct: true},
        ]
    },
    {
        question: "What is my favourite movie?",
        answers: [
            {text: "Inception", correct: true},
            {text: "Dark Knight", correct: false},
            {text: "Interstellar", correct: false},
            {text: "Avengers End Game", correct: false},
        ]
    },
    {
        question: "What is my favourite Series?",
        answers: [
            {text: "Power", correct: false},
            {text: "Ozarks", correct: false},
            {text: "Breaking Bad", correct: true},
            {text: "Prison break", correct: false},
        ]
    },
    {
        question: "Which season do I like best?",
        answers: [
            {text: "Winter", correct: false},
            {text: "Spring", correct: false},
            {text: "Summer", correct: true},
            {text: "Autumn", correct: false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    })
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `Your score is ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz()
    }
})

startQuiz();