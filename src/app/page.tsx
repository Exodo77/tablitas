"use client";

import { useState } from "react";
import Header from "@/components/multiplication-master/header";
import MultiplicationGrid from "@/components/multiplication-master/multiplication-grid";
import { Button } from "@/components/ui/button";
import QuizModal from "@/components/multiplication-master/quiz-modal";
import { Separator } from "@/components/ui/separator";

export type Difficulty = "basico" | "intermedio" | "dificil";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>("basico");

  const handleStartQuiz = (level: Difficulty) => {
    setDifficulty(level);
    setIsModalOpen(true);
  };

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-4 md:p-8">
      <Header />

      {/* Contenedor de la grilla de tablas */}
      <div className="w-full max-w-lg lg:max-w-2xl rounded-xl bg-background p-2 sm:p-4 border-t-4 border-l-4 border-r-4 border-b-8 border-yellow-500/50">
        <div className="rounded-lg bg-yellow-400/80 p-2 sm:p-4">
          <MultiplicationGrid />
        </div>
      </div>

      <Separator className="my-2 w-full max-w-screen-lg" />

      {/* Niveles: grid responsive */}
      <section className="w-full max-w-screen-lg px-1 sm:px-2">
        <h2 className="mb-4 text-center text-lg font-bold md:text-xl">
          Elige el nivel
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {/* Básico */}
          <div className="flex flex-col items-center gap-2">
            <Button
              onClick={() => handleStartQuiz("basico")}
              aria-label="Comenzar nivel básico"
              className="w-full rounded-2xl bg-green-500 px-5 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-green-600 hover:shadow-lg md:px-6 md:py-5 md:text-lg"
            >
              Nivel Básico
            </Button>
            <p className="text-center text-xs font-semibold text-muted-foreground md:text-sm">
              Tablas del 1 y 2
            </p>
          </div>

          {/* Intermedio */}
          <div className="flex flex-col items-center gap-2">
            <Button
              onClick={() => handleStartQuiz("intermedio")}
              aria-label="Comenzar nivel intermedio"
              className="w-full rounded-2xl bg-blue-500 px-5 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-blue-600 hover:shadow-lg md:px-6 md:py-5 md:text-lg"
            >
              Nivel Intermedio
            </Button>
            <p className="text-center text-xs font-semibold text-muted-foreground md:text-sm">
              Tablas del 3, 4 y 5
            </p>
          </div>

          {/* Difícil */}
          <div className="flex flex-col items-center gap-2">
            <Button
              onClick={() => handleStartQuiz("dificil")}
              aria-label="Comenzar nivel difícil"
              className="w-full rounded-2xl bg-red-500 px-5 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-red-600 hover:shadow-lg md:px-6 md:py-5 md:text-lg"
            >
              Nivel Difícil
            </Button>
            <p className="text-center text-xs font-semibold text-muted-foreground md:text-sm">
              Tablas del 6, 7, 8 y 9
            </p>
          </div>
        </div>
      </section>

      <QuizModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        difficulty={difficulty}
      />
    </main>
  );
}
