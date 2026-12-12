import React from "react";
import { useState } from "react";
import StartForm from "./components/StartForm";
import "./App.css";

function App(){
  const questions = [
    {
     id:1, ques:" In HTML, which attribute is used to make an input field mandatory?", 
     options:["required", "validate", "mandatory", "check"], 
     answer:"required" 
    },
    {
      id:2, ques:"Which keyword is used to declare a variable in JavaScript?",
      options:["var","int","def","string"],
      answer:"var" 
    },
    {
      id:3, ques:"Which data structure works on LIFO principle?", 
      options:["Queue","Stack","Array","Linked list"], 
      answer:"Stack"
    },
    {
      id:4, ques:" Which CSS property is used to create space inside an element's border?", 
      options:["margin","padding","spacing","gap"], 
      answer:"padding"
    },
    {
      id:5, ques:"Which of these is a front-end framework?", 
      options:["Node.js","Django","React","MySQL"], 
      answer:"React"
    },
    {
      id:6, ques:"Which tag is used to create a link in HTML?", 
      options:["<link>","<a>","<href>","<url>"], 
      answer:"<a>"
    },
    {
      id:7, ques:"In JavaScript, which method is used to add an element at the end of an array?", 
      options:["push()","pop()","shift()","unshift()"], 
      answer:"push()"
    },
    {
      id:8, ques:"Which HTML tag is used to create a drop-down list?", 
      options:["<input>","<select>","<dropdown>","<list>"], 
      answer:"<select>"
    },
    {
      id:9, ques:"What is the output of console.log('5' + 2) in JavaScript?", 
      options:["7","52","Error","NaN"], 
      answer:"52"
    },
    {
      id:10, ques:"Which Hook is used to manage state in React?", 
      options:["useState","useEffect","useRef","useMemo"], 
      answer:"useState"
    }
  ]

  const [current,setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [name, setName] = useState("");
  const [dept, setDept] = useState("");
  const [started, setStarted] = useState(false);

  function checkAnswer(selected){
    if(selected === questions[current].answer){
      setScore(score+1);
    }
    if(current+1 < questions.length){
      setCurrent(current+1);
    }
    else{
      setShowResult(true);
    }
  }

  function showButtons(){
    return questions[current].options.map((opt) => (
      <button onClick={() => checkAnswer(opt)}>{opt}</button>
    ))
  }

  function restartQuiz() {
  setCurrent(0);
  setScore(0);
  setShowResult(false);
}

function getMessage() {
  if (score >= 8) {
    return "Excellent! You are a Star ! "+name+" ⭐";
  } else if (score >= 5) {
    return "Great Job! Keep it up! " +name+" 👍";
  } else {
    return "Don't give up! Try Again! " +name+" 💪";
  }
  }

  if (!started) {
  return (
    <StartForm
      name={name}
      setName={setName}
      dept={dept}
      setDept={setDept}
      onStart={(e) => {
        e.preventDefault();
        setStarted(true);
      }}
    />
  );
}

  return(
    <div className="container">

    { showResult ?
      <div className="result">
      <h2 className="success">Quiz completed !!</h2>
      <h3>{getMessage()} </h3>
      <h1>Score = {score} / {questions.length}</h1>
      <button onClick={restartQuiz}>Try Again</button><br />
      
      <p>Thank you for Attending the quiz !</p>
      </div>
      :
      <div className="quiz">
        <div className="heading">
          <h1>Online Quiz</h1>
          <h4>Subject : Web Development |
          Total Marks : 10 </h4>
        </div>
        <h4 className="ques-count">Question {current + 1} / {questions.length}</h4>
        <h3>{questions[current].ques}</h3>
          { showButtons() }
      </div>
    }
    </div>
  )
}
export default App;