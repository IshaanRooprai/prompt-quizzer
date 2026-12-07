/* =====================================================
   Lab 4: Prompt Quizzer – A Quiz Game
   Author : Ishaan Rooprai
   Course : Web Development – I (CSE102)

   How to run:
   1. Open any web page in your browser (e.g. about:blank).
   2. Open the console (F12 -> Console tab).
   3. Paste this entire file and press Enter.
   4. Answer each prompt() and read the alert() feedback.
   ===================================================== */

// 1. Quiz questions array: each item is an object with a question, an answer and a hint
const quizQuestions = [
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answer: "a",
    hint: "It is a single letter, short for 'anchor'."
  },
  {
    question: "Which CSS property changes the text color of an element?",
    answer: "color",
    hint: "The name is exactly what it changes."
  },
  {
    question: "Which keyword declares a variable that cannot be reassigned in JavaScript?",
    answer: "const",
    hint: "It is short for 'constant'."
  },
  {
    question: "What does CSS stand for? (Cascading ___ Sheets)",
    answer: "style",
    hint: "It describes how a page looks."
  },
  {
    question: "Which JavaScript method converts a string to lowercase?",
    answer: "tolowercase",
    hint: "Type the method name without the brackets: toLowerCase"
  },
  {
    question: "Which CSS layout module arranges items in rows and columns (grid or flexbox)? Answer with the one that uses rows AND columns.",
    answer: "grid",
    hint: "Flexbox works in one direction; this one works in two."
  },
  {
    question: "Which HTML tag holds the main heading of a page? (Type the tag name, e.g. h1)",
    answer: "h1",
    hint: "It is the largest heading level."
  }
];

// 2. Helper: score-based message shown with the final result
function getPerformanceMessage(score, total) {
  const percent = (score / total) * 100;

  if (percent === 100) {
    return "Perfect score! Excellent work.";
  } else if (percent >= 70) {
    return "Great job! You know your basics.";
  } else if (percent >= 40) {
    return "Good effort. Review the topics you missed and try again.";
  } else {
    return "Keep practising. You will improve with every attempt.";
  }
}

// 3. Helper: save and read the high score using local storage
function updateHighScore(score) {
  try {
    const best = Number(localStorage.getItem("quizHighScore")) || 0;
    if (score > best) {
      localStorage.setItem("quizHighScore", score);
      return "New high score: " + score + "!";
    }
    return "High score: " + best;
  } catch (error) {
    // Local storage may be blocked in some browsers; the quiz still works
    return "";
  }
}

// 4. Main function: holds all the quiz logic
function runQuiz() {
  let score = 0;                       // counts correct answers
  const total = quizQuestions.length;

  // Loop through every question, one at a time
  for (let i = 0; i < total; i++) {
    const current = quizQuestions[i];

    // Ask the question
    const userInput = prompt(
      "Question " + (i + 1) + " of " + total + ":\n\n" + current.question
    );

    // If the user presses Cancel, stop the quiz early
    if (userInput === null) {
      alert("Quiz cancelled. Your score so far: " + score + " / " + i);
      return;
    }

    // Normalize the input so case and extra spaces do not matter
    const cleanedAnswer = userInput.toLowerCase().trim();

    // Check the answer and give immediate feedback
    if (cleanedAnswer === current.answer) {
      score++;
      alert("Correct! Your score is now " + score + ".");
    } else {
      alert(
        "Wrong. The correct answer is: " + current.answer +
        "\nHint: " + current.hint
      );
    }
  }

  // Display the final score
  const message = getPerformanceMessage(score, total);
  const highScoreText = updateHighScore(score);
  alert(
    "Quiz complete!\n\nFinal score: " + score + " / " + total +
    "\n" + message + "\n" + highScoreText
  );

  // Restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  } else {
    console.log("Thanks for playing! Final score: " + score + " / " + total);
  }
}

// 5. Start the quiz
runQuiz();
