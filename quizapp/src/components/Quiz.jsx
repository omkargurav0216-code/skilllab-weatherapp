import QuesList from "./QuesList";
import { useState } from "react";
import "./Quiz.css";
import ReactConfetti from "react-confetti";

function Quiz() {
  const Questions = [
    {
      question: "What is npm?",
      options: [
        "node package manager",
        "no packaging marketer",
        "new package manager",
        "All of the above",
      ],
      answer: "node package manager",
    },
    {
      question: "What is the purpose of useState in React?",
      options: ["To manage component lifecycle", "To handle side effects", "To store and update state", "To create global variables"],
      answer: "To store and update state",
    },
    {
      question: "Which hook is used to perform side effects in React?",
      options: ["useState", "useEffect", "useContext", "useRef"],
      answer: "useEffect",
    },
    {
      question: "What is the Virtual DOM in React?",
      options: ["A real DOM element", "A copy of the real DOM", "A database for storing UI", "A CSS framework"],
      answer: "A copy of the real DOM",
    },
    {
      question: "What is a component in React?",
      options: ["A database table",  "A CSS file", "A server","A reusable piece of UI"],
      answer: "A reusable piece of UI",
    },
  ];

  const [currQuesIndex, setCurrQuesIndex] = useState(0);
  const [currAns, setCurrAns] = useState(null);
  const [score, setScore] = useState(0);

  const handleClick = (option) => {
    setCurrAns(option);
    if (option === Questions[currQuesIndex].answer) {
      setScore(score + 1);
    }
  };
  const handleNextQues = () => {
    setCurrQuesIndex(currQuesIndex + 1);
    setCurrAns(null);
  };

  const progressPercent = ((currQuesIndex) / Questions.length) * 100;
  return (
    <>
      <div className="div">
        <div className="progress-container">
  <div
    className="progress-bar"
    style={{ width: `${progressPercent}%` }}
  ></div>
</div>

<p className="progress-text">
  Question {currQuesIndex + 1} of {Questions.length}
</p>
        {currQuesIndex < Questions.length ? (
          <div>
            <QuesList
              question={Questions[currQuesIndex].question}
              options={Questions[currQuesIndex].options}
              handleClick={handleClick}
              currAns={currAns}
            />
            <button
              disabled={currAns === null}
              className={currAns === null ? "button-disable" : "button"}
              onClick={handleNextQues}
            >
              Next Question
            </button>
          </div>
        ) : (
          <div className="result">
            {score === Questions.length && <ReactConfetti/>}
            <h2>Quiz Completed!</h2>
            <p className="score">
              Your Score: {score} / {Questions.length}
            </p>

            <button
              className="button"
              onClick={() => {
                setCurrQuesIndex(0);
                setScore(0);
                setCurrAns(null);
              }}
            >
              Restart Quiz
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Quiz;
