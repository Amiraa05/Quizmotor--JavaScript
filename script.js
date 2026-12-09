
let questions = [];
const statusElement = document.getElementById("status");
const questionsElement = document.getElementById("questions");
const feedbackElement = document.getElementById("feedback");
const resultElement = document.getElementById("result");
const welcomeElement = document.getElementById("welcome");
const quizElement = document.getElementById("quiz");
const startButton = document.getElementById("startButton");

let currentQuestionIndex = 0;


function getCurrentQuestion() {
  return questions[currentQuestionIndex];
}

//nästa fråga 
function nextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    return getCurrentQuestion();
  }
  return null;
}
//kontrollering av svar     
function checkAnswer(question, userAnswer)
{
  if (question.type === "single") {
       return userAnswer === question.answer;
  }

  if (question.type === "multiple") {
    return JSON.stringify(userAnswer.slice().sort()) === JSON.stringify(question.answer.slice().sort());
  }
 
  if (question.type === "text") {
    return userAnswer.toLowerCase().trim() === question.answer.toLowerCase().trim();
  }

  if (question.type === "boolean"){
    return userAnswer === question.answer;
  }
  if (question.type === "scale") {
    return null;
  }
  return null;
}
  
  ///Här räknas poäng för svar
  function calculateScore(userAnswers) {
    let score = 0;

    for (let i = 0; i < questions.length; i++){
      if (!("answer" in questions[i])) {
      continue;
    }

    if (checkAnswer(questions[i], userAnswers[i]) === true) {
      score++;
    }
  }
  return score;
  }
// Visa slutresultatet
function showResult() {
  const score = calculateScore(userAnswers);
  const totalQuestions = questions.filter(function (question) {
    return "answer" in question;
  }).length;

  statusElement.textContent = "Quizet är klart!";
  questionsElement.textContent = "";
  feedbackElement.textContent = "";

  resultElement.hidden = false;

  resultElement.innerHTML = `
    <h2>Ditt resultat!</h2>
    <div class="score-circle">${score}/${totalQuestions}</div>
    <h3>Bra jobbat! 🎉</h3>
    <p>Du fick ${score} rätt av ${totalQuestions}  frågor.</p>
    <button id="restartButton">Starta om quiz</button>
`;
  const restartButton = document.getElementById("restartButton");

restartButton.addEventListener("click", function () {
  currentQuestionIndex = 0;
  userAnswers.length = 0;

  resultElement.hidden = true;
  feedbackElement.textContent = "";
  feedbackElement.classList.remove("correct", "incorrect");

  showQuestion();
});
}
const userAnswers = [];


function showQuestion() {
  const question = getCurrentQuestion();

  statusElement.textContent =
    "Fråga " + (currentQuestionIndex + 1) + " av " + questions.length;

  questionsElement.textContent = "";


  const questionText = document.createElement("p");
  questionText.textContent = question.text;
  questionsElement.appendChild(questionText);

  // Mina svaralternetiv i quiz 
  if (question.type === "single") {
    question.options.forEach((option, index) => {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = "radio";
      input.name = "answer";
      input.value = index;

      label.appendChild(input);
      label.appendChild(document.createTextNode(option));

      questionsElement.appendChild(label);
    });
  }
  else if (question.type === "multiple") {
    question.options.forEach((option, index) => {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = "checkbox";
      input.name = "answer";
      input.value = index;

      label.appendChild(input);
      label.appendChild(document.createTextNode(option));

      questionsElement.appendChild(label);
    });
  }

  else if (question.type === "text") {
    const input = document.createElement("input");

    input.type = "text";
    input.name = "answer";

    questionsElement.appendChild(input);
    
  }
  // Fråga 4: Sant eller falskt
  else if (question.type === "boolean") {
    const options = ["Sant", "Falskt"];

    options.forEach((option, index) => {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = "radio";
      input.name = "answer";
      input.value = index;

      label.appendChild(input);
      label.appendChild(document.createTextNode(option));

      questionsElement.appendChild(label);
    });
  }

  
  else if (question.type === "scale") {
    for (let i = question.min; i <= question.max; i++) {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = "radio";
      input.name = "answer";
      input.value = i;

      label.appendChild(input);
      label.appendChild(document.createTextNode(i));

      questionsElement.appendChild(label);
    }
  }

  // Svara-knappen
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Svara";

  questionsElement.appendChild(button);
  button.addEventListener("click", function () {
    let userAnswer;
   



    if (question.type === "multiple") {
      const selectedAnswers = document.querySelectorAll(
        'input[name="answer"]:checked'
      );

      if (selectedAnswers.length === 0) {
        feedbackElement.textContent = "Du måste välja ett svar!";
        return;
      }

      userAnswer = Array.from(selectedAnswers).map(function (input) {
        return Number(input.value);
      });
    }


    else if (question.type === "text") {
      const textInput = document.querySelector(
        'input[name="answer"]'
      );

      if (textInput.value.trim() === "") {
        feedbackElement.textContent = "Du måste skriva ett svar!";
        return;
      }

      userAnswer = textInput.value;
    }

    
    else {
      const selectedAnswer = document.querySelector(
        'input[name="answer"]:checked'
      );

      if (selectedAnswer === null) {
        feedbackElement.textContent = "Du måste välja ett svar!";
        return;
      }

      userAnswer = Number(selectedAnswer.value);

    
      if (question.type === "boolean") {
        userAnswer = userAnswer === 0;
      }
    }

    userAnswers[currentQuestionIndex] = userAnswer;

    const isCorrect = checkAnswer(question, userAnswer);

    button.disabled = true;

    // feedback till svar
feedbackElement.classList.remove("correct", "incorrect");

if (question.type === "scale") {
  feedbackElement.textContent =
    "Du valde " + userAnswer + " av 5.";
} else if (isCorrect) {
  feedbackElement.textContent = "Rätt svar!";
  feedbackElement.classList.add("correct");
} else {
  feedbackElement.textContent = "Fel svar!";
  feedbackElement.classList.add("incorrect");
}

    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.textContent = "Nästa fråga";

    questionsElement.appendChild(nextButton);

    nextButton.addEventListener("click", function () {
      if (currentQuestionIndex < questions.length - 1) {
        nextQuestion();
        feedbackElement.textContent = "";
        showQuestion();
        } else {
  showResult();

      }
    });
  });
}


fetch("questions.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Det gick ej att hämta frågorna.");
    }

    return response.json();
  })
  .then(function (data) {
    questions = data;

    startButton.addEventListener("click", function () {
      welcomeElement.hidden = true;
      quizElement.hidden = false;
      showQuestion();
    });
  })
  .catch(function (error) {
    statusElement.textContent = "Det gick inte att hämta frågorna.";
    console.log(error);
  });
