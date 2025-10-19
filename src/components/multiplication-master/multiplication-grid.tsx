"use client";

import { useState, useRef } from "react";
import { cn } from "@/lib/utils";

export default function MultiplicationGrid() {
  const [revealedCells, setRevealedCells] = useState<Set<string>>(new Set());
  const gridSize = 10;
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleCellClick = (row: number, col: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(error => console.error("Error playing audio:", error));
    }

    const cellId = `${row}-${col}`;
    setRevealedCells((prevRevealedCells) => {
      const newRevealedCells = new Set(prevRevealedCells);
      if (newRevealedCells.has(cellId)) {
        newRevealedCells.delete(cellId);
      } else {
        newRevealedCells.add(cellId);
      }
      return newRevealedCells;
    });
  };

  const renderCell = (row: number, col: number) => {
    // Header Row
    if (row === 0) {
      return (
        <div
          key={`header-col-${col}`}
          className="flex items-center justify-center aspect-square w-full rounded-md bg-yellow-400 text-blue-800 text-lg sm:text-xl md:text-2xl font-bold border-2 border-yellow-500/50"
        >
          {col === 0 ? "×" : col}
        </div>
      );
    }
    // Header Column
    if (col === 0) {
      return (
        <div
          key={`header-row-${row}`}
          className="flex items-center justify-center aspect-square w-full rounded-md bg-yellow-400 text-blue-800 text-lg sm:text-xl md:text-2xl font-bold border-2 border-yellow-500/50"
        >
          {row}
        </div>
      );
    }

    // Multiplication cells
    const cellId = `${row}-${col}`;
    const isRevealed = revealedCells.has(cellId);

    return (
      <button
        key={cellId}
        onClick={() => handleCellClick(row, col)}
        className={cn(
          "relative aspect-square w-full rounded-md font-bold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background border-2",
          isRevealed
            ? "bg-green-500 text-white border-green-600"
            : "bg-white text-primary border-gray-300",
        )}
        aria-live="polite"
        aria-label={`Calcular ${row} por ${col}. Presiona para mostrar u ocultar la respuesta.`}
        aria-pressed={isRevealed}
      >
        <span
          className={cn(
            "transition-opacity duration-100 flex items-center justify-center text-[10px] sm:text-xs md:text-sm",
            isRevealed ? "opacity-0" : "opacity-100"
          )}
          aria-hidden={isRevealed}
        >
          {row}&times;{col}
        </span>
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-opacity duration-100 text-base sm:text-2xl md:text-3xl",
            isRevealed ? "opacity-100" : "opacity-0"
          )}
          aria-hidden={!isRevealed}
        >
          {row * col}
        </span>
      </button>
    );
  };

  return (
    <section className="flex flex-col items-center">
      <audio ref={audioRef} src="https://www.soundjay.com/buttons/sounds/button-3.mp3" preload="auto"></audio>
      <div className="w-full">
        <div className="grid grid-cols-10 gap-1 sm:gap-2">
          {Array.from({ length: gridSize }).map((_, rowIndex) =>
            Array.from({ length: gridSize }).map((_, colIndex) =>
              renderCell(rowIndex, colIndex)
            )
          )}
        </div>
      </div>
    </section>
  );
}