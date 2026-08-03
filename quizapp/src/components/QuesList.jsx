import React, { Component } from "react";

export default function QuesList({ question, options, handleClick, currAns }) {
  return (
    <>
      <div>
        <h2>{question}</h2>
        <ul>
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleClick(option)}
              className={currAns === option ? "selected" : ""}
            >
              {option}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
