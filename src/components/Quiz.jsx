import { useState, useCallback } from "react";
import QUESTION from '../questions.js';
import Question from "./Question.jsx";
import Summary from "./Summary.jsx";
export default function Quiz(){

    const [userAnswers, setUserAnswers] = useState([]);
    const activeQuestionIndex = userAnswers.length;
  
    const quizIsComplete = (activeQuestionIndex === QUESTION.length);

    const handleSelectedAnswer = useCallback(
        function handleSelectedAnswer(selectedAnswer){
        setUserAnswers((prevSelectedAnswer) => {
            return [...prevSelectedAnswer, selectedAnswer];
        });
    }, []);

    const handleSkipAnswer = useCallback(() =>
        handleSelectedAnswer(null), [handleSelectedAnswer]);
      
    if(quizIsComplete){
        console.log("Quiz Completed");
        return (
            <Summary userAnswers={userAnswers}/>
        )
    }
  
    return (
    <div id="quiz">
        <Question key={activeQuestionIndex} 
            index={activeQuestionIndex} 
            onSelectAnswer={handleSelectedAnswer} 
            onSkipAnswer={handleSkipAnswer}/>
    </div>
)}