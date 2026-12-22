let questions = [];
let currentQuestionIndex = 0;
let userAnswers = [];

const statusElement = document.getElementById("status");
const questionsElement = document.getElementById("questions");
const feedbackElement = document.getElementById("feedback");
const resultElement = document.getElementById("result");
const welcomeElement = document.getElementById("welcome");
const quizElement = document.getElementById("quiz");
const startButton = document.getElementById("startButton");
const questionCountElement = document.getElementById("questionCount");


//Här hämtad frågorna
function getCurrentQuestion() {
  return questions[currentQuestionIndex];
}

//Här börjar nästa fråga hämtas 
function nextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    return getCurrentQuestion();
  }
  return null;
}

//Här sker kontrollering av svar     
function checkAnswer(question, userAnswer) {
  if (question.type === "single" || question.type === "boolean") {
    return userAnswer === question.answer;
  }

  if (question.type === "multiple")
  {
    return JSON.stringify(userAnswer.slice().sort()) === JSON.stringify(question.answer.slice().sort());
  }
 
  if (question.type === "text") {
    return userAnswer.toLowerCase().trim() === question.answer.toLowerCase().trim();
  }

  if (question.type === "boolean") {
    return userAnswer === question.answer;
  }

  return null;
}

  ///Här räknas poäng för svar
  function calculateScore(userAnswers) {
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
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
  feedbackElement.classList.remove("correct", "incorrect");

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
  showQuestion();
});
}


// Här skapas radioknappar eller kryssrutor från en lista med alternativ
function renderChoices(inputType, choices) {
  choices.forEach(function (choice) {
    const label = document.createElement("label");
    const input = document.createElement("input");

    input.type = inputType;
    input.name = "answer";
    input.value = choice.value;

    label.appendChild(input);
    label.appendChild(document.createTextNode(choice.text));
    questionsElement.appendChild(label);
  });
}

//Här ska frågorna visas
function showQuestion() {
  const question = getCurrentQuestion();

  statusElement.textContent =
    "Fråga " + (currentQuestionIndex + 1) + " av " + questions.length;

  questionsElement.textContent = "";
  feedbackElement.textContent = "";
  feedbackElement.classList.remove("correct", "incorrect");

  const questionText = document.createElement("p");
  questionText.textContent = question.text;
  questionsElement.appendChild(questionText);

  // Mina svaralternetiv i quiz 
  if (question.type === "single") {
    const choices = question.options.map(function (option, index) {
      return { value: index, text: option };
    });
  
    const inputType = question.type === "single" ? "radio" : "checkbox";
    renderChoices(inputType, choices);
  } else if (question.type === "boolean") {
    renderChoices("radio", [
      { value: 0, text: "Sant" },
      { value: 1, text: "Falskt" },
    ]);
   
  }
  else if (question.type === "multiple") {
    const choices = question.options.map(function (option, index) {
      return { value: index, text: option };
    });
    renderChoices("checkbox", choices);

    //Frågetyp text
  } else if (question.type === "text") {
    const input = document.createElement("input");
    input.type = "text";
    input.name = "answer";
    questionsElement.appendChild(input);
  }
  // Frågetyp som är scale
  else if (question.type === "scale") {
    const choices = [];
    for (let i = question.min; i <= question.max; i++) {
      choices.push({ value: i, text: i });
    }
    renderChoices("radio", choices);
  }
  // Svara-knappen
  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Svara";
  questionsElement.appendChild(button);
}

questionsElement.addEventListener("submit", function (event) {
  event.preventDefault();

  const question = getCurrentQuestion();
  const button = event.submitter;
  let userAnswer;

//Här hämtar fler valda svar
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

// Här hämtas textsvaret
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

    // Här visas feedback till svar
feedbackElement.classList.remove("correct", "incorrect");

if (question.type === "scale") {
  feedbackElement.textContent =
    "Du valde " + userAnswer + " av " + question.max + ".";
} else if (isCorrect) {
  feedbackElement.textContent = "Rätt svar!";
  feedbackElement.classList.add("correct");
} else {
  feedbackElement.textContent = "Fel svar!";
  feedbackElement.classList.add("incorrect");
}

//Här skapar knappen-nästa
    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.textContent = "Nästa fråga";
    questionsElement.appendChild(nextButton);

nextButton.addEventListener("click", function () {
      if (currentQuestionIndex < questions.length - 1) {
        nextQuestion();
        showQuestion();
        } else {
        showResult();
      }
    });
});
  
// Visar fel på välkomstsidan, där användaren ser det
function showError(message) {
  const errorText = document.createElement("p");
  errorText.textContent = message;
  welcomeElement.appendChild(errorText);
  startButton.disabled = true;
}


//Här hämtas frågor från JSON-filen
fetch("questions.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Det gick ej att hämta frågorna.");
    }
    return response.json();

  })
    .then(function (data) {
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Det finns inga frågor att visa.");
    }
    questions = data;

    if (questionCountElement) {
      questionCountElement.textContent = questions.length;
    }

    startButton.addEventListener("click", function () {
      welcomeElement.hidden = true;
      quizElement.hidden = false;
      showQuestion();
    });
    })
  
  .catch(function (error) {
    showError("Det gick inte att hämta frågorna." + error.message);
    console.log(error);
  });
