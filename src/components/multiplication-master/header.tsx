import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="text-center flex flex-col items-center gap-2">
      <div className="bg-accent text-accent-foreground rounded-full px-8 py-3 shadow-lg flex items-center gap-4">
        <Sparkles className="w-6 h-6 text-yellow-300" />
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Multiplicación
        </h1>
        <Sparkles className="w-6 h-6 text-yellow-300" />
      </div>
      <p className="text-primary font-semibold md:text-lg">Presiona para revelar el resultado</p>
    </header>
  );
}
