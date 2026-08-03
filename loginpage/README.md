# Login Page

A React authentication interface that allows users to switch between login and signup forms. The application includes basic client-side form validation and demonstrates conditional rendering, controlled form inputs, and state management using React Hooks.

---

## Project Overview

The **Login Page** is a simple authentication UI built with React. Users can toggle between Login and Signup forms, enter their credentials, and receive validation feedback before a success message is displayed.

This project focuses on building interactive forms and managing user input using React's component state.

---

## What I Learned

While building this project, I gained practical experience with:

* Creating reusable React components.
* Managing component state using the `useState` Hook.
* Building controlled form components for handling user input.
* Implementing conditional rendering to switch between Login and Signup forms.
* Performing basic client-side form validation.
* Handling button click events and user interactions.
* Updating the UI dynamically based on application state.
* Designing a clean authentication interface using CSS Flexbox.

---


## Features

* Toggle between Login and Signup forms
* Controlled form inputs
* Client-side form validation
* Email format validation
* Minimum password length validation
* Confirm password validation during signup
* Success and validation alerts
* "Forgot Password" link placeholder
* Clean and responsive authentication interface

---

## Technologies Used

* React
* JavaScript (ES6+)
* CSS3

---

## Project Structure

```text
loginpage/
│
├── src/
│   ├── App.jsx
│   ├── AuthForm.jsx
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

cd skilllab-react-projects/loginpage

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

1. Open the application.
2. Select either **Login** or **Signup**.
3. Enter the required information.
4. Submit the form.
5. If the input passes validation, a success message is displayed.
6. If validation fails, an appropriate alert message is shown.

---

## Future Improvements

* Show validation messages within the UI instead of browser alerts.
* Clear form fields after successful submission.
* Add password visibility toggle.
* Implement real authentication using a backend service.
* Store authenticated users securely.
* Improve form accessibility and keyboard navigation.
* Add responsive layouts for smaller devices.

---

## License

This project was developed for educational purposes as part of the **skilllab-react-projects** repository.
