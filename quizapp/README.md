# Quiz App

A simple React quiz application that presents multiple-choice questions, tracks the user's score, displays quiz progress, and allows the quiz to be restarted after completion. The project demonstrates state management, conditional rendering, and interactive user interfaces in React.

---

## Project Overview

The **Quiz App** is a React-based multiple-choice quiz application designed to test basic React and JavaScript knowledge. Users answer one question at a time, view their progress through the quiz, receive a final score upon completion, and can restart the quiz to try again.

The application also includes a progress bar and a celebration animation when all questions are answered correctly.

---

## What I Learned

While building this project, I gained practical experience with:

* Creating reusable React components to separate the quiz logic from the question display.
* Managing multiple pieces of state using the `useState` Hook.
* Passing data and event handlers between parent and child components using props.
* Rendering lists dynamically using the `map()` function.
* Handling user interactions such as selecting answers and navigating through questions.
* Using conditional rendering to display quiz questions and the final results screen.
* Updating the UI based on application state.
* Building a progress indicator using dynamic inline styles.
* Integrating a third-party React library (`react-confetti`) to enhance the user experience.
* Designing an interactive interface with CSS animations and neumorphism styling.

---

## Features

* Multiple-choice quiz interface
* One question displayed at a time
* Option selection with visual feedback
* Progress bar showing quiz completion
* Current question indicator
* Score calculation
* Final results screen
* Quiz restart functionality
* Confetti animation for a perfect score
* Modern neumorphism-inspired user interface

---

## Technologies Used

* React
* JavaScript (ES6+)
* CSS3
* React Confetti

---

## Project Structure

```text
quizapp/
│
├── src/
│   ├── components/
│   │   ├── Quiz.jsx
│   │   ├── Quiz.css
│   │   └── QuesList.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
└── README.md
```

---

## Installation

```bash
git clone https://github.com/your-username/skilllab-react-projects.git

cd skilllab-react-projects/quizapp

npm install
```

---

## Running the Project

```bash
npm run dev
```

Open the development server in your browser (typically `http://localhost:5173`).

---

## Usage

1. Read the displayed question.
2. Select one of the available options.
3. Click **Next Question** to continue.
4. Repeat until all questions are completed.
5. View your final score.
6. Click **Restart Quiz** to take the quiz again.

---

## Future Improvements

* Load questions from an external JSON file or API.
* Shuffle questions and answer options.
* Add a timer for each question.
* Display correct and incorrect answers after quiz completion.
* Provide score-based feedback or performance messages.
* Support different quiz categories and difficulty levels.
* Store high scores using local storage.

---

## License

This project was developed for educational purposes as part of the **skilllab-react-projects** repository.
