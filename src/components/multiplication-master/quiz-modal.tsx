"use client";

import { useState, useEffect, useRef } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, X, Sparkles } from "lucide-react";
import type { Difficulty } from "@/app/page";
import { Progress } from "@/components/ui/progress";

type QuizState = "playing" | "correct" | "incorrect" | "completed";

const difficultyLevels: Record<Difficulty, number[]> = {
  basico: [1, 2],
  intermedio: [3, 4, 5],
  dificil: [6, 7, 8, 9],
};

export default function QuizModal({
  isOpen,
  onOpenChange,
  difficulty,
}: {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  difficulty: Difficulty;
}) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [quizState, setQuizState] = useState<QuizState>("playing");
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);

  const correctSoundRef = useRef<HTMLAudioElement>(null);
  const incorrectSoundRef = useRef<HTMLAudioElement>(null);
  const amazingSoundRef = useRef<HTMLAudioElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const restartButtonRef = useRef<HTMLButtonElement>(null);

  const generateNewQuestion = () => {
    const tableOptions = difficultyLevels[difficulty];
    const randomTableIndex = Math.floor(Math.random() * tableOptions.length);
    const selectedNum1 = tableOptions[randomTableIndex];

    setNum1(selectedNum1);
    setNum2(Math.floor(Math.random() * 10) + 1);
    setUserAnswer("");
    setQuizState("playing");
  };

  useEffect(() => {
    if (isOpen) {
      setCorrectAnswersCount(0);
      generateNewQuestion();
    }
  }, [isOpen, difficulty]);

  useEffect(() => {
    if (quizState === 'playing' && inputRef.current) {
      inputRef.current.focus();
    } else if (quizState === 'correct' || quizState === 'incorrect') {
      nextButtonRef.current?.focus();
    } else if (quizState === 'completed') {
      restartButtonRef.current?.focus();
    }
  }, [quizState]);

  const handleCheckAnswer = () => {
    const correctAnswer = num1 * num2;
    if (parseInt(userAnswer) === correctAnswer) {
      const newCorrectCount = correctAnswersCount + 1;
      setCorrectAnswersCount(newCorrectCount);
      if (newCorrectCount === 4) {
        setQuizState("completed");
        amazingSoundRef.current?.play();
      } else {
        setQuizState("correct");
        correctSoundRef.current?.play();
      }
    } else {
      setQuizState("incorrect");
      setCorrectAnswersCount(0);
      incorrectSoundRef.current?.play();
    }
  };

  const handleNextQuestion = () => {
    generateNewQuestion();
  };
  
  const handleRestartQuiz = () => {
    setCorrectAnswersCount(0);
    generateNewQuestion();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();

    if (quizState === 'playing') {
      handleCheckAnswer();
    } else if (quizState === 'correct' || quizState === 'incorrect') {
      handleNextQuestion();
    } else if (quizState === 'completed') {
      handleRestartQuiz();
    }
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent onKeyDown={handleKeyDown} className="bg-yellow-100 border-yellow-400">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center text-2xl font-bold text-blue-800">
            {quizState !== 'completed' ? '¿Cuánto es...' : ''}
          </AlertDialogTitle>
        </AlertDialogHeader>

        <div className="flex flex-col items-center justify-center gap-4 my-4">
          {quizState !== 'completed' && (
            <div className="w-full px-8">
               <Progress value={(correctAnswersCount / 4) * 100} className="w-full mb-4 h-4 border border-blue-200" />
            </div>
          )}
          {quizState !== 'completed' && (
            <div className="text-5xl font-bold text-primary">
              {num1} &times; {num2}
            </div>
          )}

          {quizState === "playing" && (
            <Input
              ref={inputRef}
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="text-center text-2xl w-40"
              autoFocus
            />
          )}

          {quizState === "correct" && (
            <div className="flex flex-col items-center gap-2 text-green-600">
              <Check className="w-20 h-20" />
              <p className="text-2xl font-bold">¡Correcto!</p>
            </div>
          )}

          {quizState === "incorrect" && (
            <div className="flex flex-col items-center gap-2 text-red-600">
              <X className="w-20 h-20" />
              <p className="text-2xl font-bold">¡Incorrecto!</p>
              <p className="text-lg">La respuesta era {num1 * num2}</p>
            </div>
          )}
          
          {quizState === "completed" && (
            <div className="flex flex-col items-center gap-4 text-blue-600">
              <Sparkles className="w-24 h-24 text-yellow-400" />
              <p className="text-4xl font-bold">¡Eres increíble!</p>
            </div>
          )}
        </div>

        <AlertDialogFooter className="flex justify-center">
          {quizState === "playing" ? (
            <>
              <AlertDialogCancel asChild>
                <Button variant="outline">Volver</Button>
              </AlertDialogCancel>
              <Button onClick={handleCheckAnswer}>Comprobar</Button>
            </>
          ) : quizState === 'completed' ? (
            <>
             <AlertDialogCancel asChild>
                <Button variant="outline">Volver</Button>
              </AlertDialogCancel>
             <Button ref={restartButtonRef} onClick={handleRestartQuiz}>Volver a empezar</Button>
            </>
          ) : (
            <>
             <AlertDialogCancel asChild>
                <Button variant="outline">Volver</Button>
              </AlertDialogCancel>
            <Button ref={nextButtonRef} onClick={handleNextQuestion}>Siguiente Pregunta</Button>
            </>
          )}
        </AlertDialogFooter>
        <audio
          ref={correctSoundRef}
          src="https://www.soundjay.com/buttons/sounds/button-1.mp3"
          preload="auto"
        ></audio>
        <audio
          ref={incorrectSoundRef}
          src="https://www.soundjay.com/buttons/sounds/button-4.mp3"
          preload="auto"
        ></audio>
        <audio
          ref={amazingSoundRef}
          src="https://www.soundjay.com/misc/sounds/magic-chime-01.mp3"
          preload="auto"
        ></audio>
      </AlertDialogContent>
    </AlertDialog>
  );
}
