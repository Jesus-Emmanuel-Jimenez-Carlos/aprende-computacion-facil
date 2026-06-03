import { useState, useEffect } from "react";
import { Play, RotateCcw, ArrowRight, ArrowDown, Award, Sparkles } from "lucide-react";

export default function ProgrammingSimulator() {
  const GRID_SIZE = 5;
  const GOAL_X = 4;
  const GOAL_Y = 4;

  const [robotX, setRobotX] = useState<number>(0);
  const [robotY, setRobotY] = useState<number>(0);
  const [program, setProgram] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentInstructionIdx, setCurrentInstructionIdx] = useState<number>(-1);
  const [gameStatus, setGameStatus] = useState<"IDLE" | "SUCCESS" | "FAILED">("IDLE");

  // Reset playfield
  const resetRobot = () => {
    setRobotX(0);
    setRobotY(0);
    setIsRunning(false);
    setCurrentInstructionIdx(-1);
    setGameStatus("IDLE");
  };

  const clearProgram = () => {
    setProgram([]);
    resetRobot();
  };

  // Add commands
  const addCommand = (command: "RIGHT" | "DOWN") => {
    if (program.length < 10) {
      setProgram((prev) => [...prev, command]);
    }
  };

  // Preset templates
  const loadTemplate = (type: "DIAGONAL" | "LOOP") => {
    if (type === "DIAGONAL") {
      setProgram(["RIGHT", "DOWN", "RIGHT", "DOWN", "RIGHT", "DOWN", "RIGHT", "DOWN"]);
    } else {
      setProgram(["RIGHT", "RIGHT", "RIGHT", "RIGHT", "DOWN", "DOWN", "DOWN", "DOWN"]);
    }
    resetRobot();
  };

  // Run program step-by-step
  useEffect(() => {
    if (!isRunning) return;

    if (currentInstructionIdx === -1) {
      // Start
      setCurrentInstructionIdx(0);
      return;
    }

    if (currentInstructionIdx >= program.length) {
      // Completed instructions, check win
      setIsRunning(false);
      if (robotX === GOAL_X && robotY === GOAL_Y) {
        setGameStatus("SUCCESS");
      } else {
        setGameStatus("FAILED");
      }
      return;
    }

    // Process step
    const timer = setTimeout(() => {
      const command = program[currentInstructionIdx];
      let newX = robotX;
      let newY = robotY;

      if (command === "RIGHT") {
        newX = Math.min(GRID_SIZE - 1, robotX + 1);
      } else if (command === "DOWN") {
        newY = Math.min(GRID_SIZE - 1, robotY + 1);
      }

      setRobotX(newX);
      setRobotY(newY);
      setCurrentInstructionIdx((prev) => prev + 1);
    }, 600);

    return () => clearTimeout(timer);
  }, [isRunning, currentInstructionIdx, program, robotX, robotY]);

  // Check goal position instantly for safety
  useEffect(() => {
    if (robotX === GOAL_X && robotY === GOAL_Y && isRunning) {
      setIsRunning(false);
      setGameStatus("SUCCESS");
    }
  }, [robotX, robotY]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl" id="programming-sim">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-violet-400 font-sans tracking-tight">
            🤖 Programación: Construye un Algoritmo
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Los programas son secuencias de instrucciones. ¡Domina los bucles y flujos secuenciales!
          </p>
        </div>
        <div className="flex items-center gap-2 bg-violet-950/40 border border-violet-900/50 px-3 py-1.5 rounded-full text-xs text-violet-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Secuenciación y Algoritmos</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Command Toolbar & Program Panel - Left */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-slate-950 rounded-xl p-5 border border-slate-800">
            <h4 className="text-sm font-semibold text-slate-200 mb-3 font-sans">⚡ 1. Agrega instrucciones (Máx 10)</h4>
            
            <div className="flex gap-3 mb-4">
              <button
                onClick={() => addCommand("RIGHT")}
                disabled={isRunning}
                className="flex-1 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition active:scale-95 text-center"
              >
                <ArrowRight className="w-4 h-4" />
                <span>Mover Derecha (➡️)</span>
              </button>
              <button
                onClick={() => addCommand("DOWN")}
                disabled={isRunning}
                className="flex-1 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition active:scale-95 text-center"
              >
                <ArrowDown className="w-4 h-4" />
                <span>Mover Abajo (⬇️)</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-500">¿No sabes qué escribir? Carga ayuda rápida:</span>
              <button
                onClick={() => loadTemplate("DIAGONAL")}
                disabled={isRunning}
                className="text-[10px] bg-slate-900 border border-slate-750 px-2 py-1 rounded text-violet-300 cursor-pointer"
              >
                Escalera
              </button>
              <button
                onClick={() => loadTemplate("LOOP")}
                disabled={isRunning}
                className="text-[10px] bg-slate-900 border border-slate-750 px-2 py-1 rounded text-violet-300 cursor-pointer"
              >
                Esquina
              </button>
            </div>
          </div>

          {/* Program Code List */}
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800">
            <h4 className="text-xs font-mono uppercase text-slate-500 tracking-wider font-bold mb-3">LISTA DE MI CÓDIGO</h4>
            {program.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-550 italic border border-dashed border-slate-800 rounded-lg">
                Agrega algunos comandos para dar instrucciones a tu robot.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {program.map((cmd, idx) => {
                  const isCurrent = currentInstructionIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`px-3 py-2 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                        isCurrent
                          ? "bg-violet-400 text-slate-950 font-black scale-105 border border-white"
                          : "bg-slate-900 text-slate-350 border border-slate-800"
                      }`}
                    >
                      <span className="text-[10px] text-slate-500">#{idx + 1}</span>
                      {cmd === "RIGHT" ? "DERECHA" : "ABAJO"}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Run and Clear Panels */}
            {program.length > 0 && (
              <div className="flex gap-2.5 mt-5">
                <button
                  onClick={() => setIsRunning(true)}
                  disabled={isRunning || gameStatus === "SUCCESS"}
                  className="flex-1 bg-violet-400 text-slate-950 hover:bg-violet-300 disabled:opacity-50 font-bold text-xs py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition active:scale-95"
                >
                  <Play className="w-4 h-4" />
                  <span>¡Correr mi Algoritmo!</span>
                </button>
                <button
                  onClick={clearProgram}
                  className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs py-2 px-3.5 rounded-lg flex items-center justify-center cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Robot Playground Grid- Right */}
        <div className="lg:col-span-6 bg-slate-950 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between items-center min-h-[340px]">
          {/* Game Alerts */}
          {gameStatus === "SUCCESS" && (
            <div className="w-full bg-green-950/50 border border-green-800/60 p-3.5 rounded-xl text-center mb-4 flex items-center justify-center gap-2">
              <Award className="w-5 h-5 text-green-400" />
              <span className="text-xs text-green-300 font-bold">
                ¡Éxito total! Tu robot llegó a la batería 🎉 Almacenaste energía.
              </span>
            </div>
          )}

          {gameStatus === "FAILED" && (
            <div className="w-full bg-red-950/50 border border-red-800/60 p-3.5 rounded-xl text-center mb-4 flex items-center justify-center gap-2">
              <span className="text-xs text-red-300">
                Upps, pusiste pocas instrucciones o fuiste en dirección contraria sin llegar a la batería. ¡Inténtalo de nuevo!
              </span>
              <button
                onClick={resetRobot}
                className="text-[10px] bg-red-800/80 hover:bg-red-750 font-bold px-2 py-1 rounded text-white cursor-pointer"
              >
                Reintentar
              </button>
            </div>
          )}

          {/* Grid Box */}
          <div className="grid grid-cols-5 gap-2 w-64 h-64 bg-slate-900/60 p-3.5 border-2 border-slate-800 rounded-2xl relative">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
              const x = idx % GRID_SIZE;
              const y = Math.floor(idx / GRID_SIZE);

              const isRobot = robotX === x && robotY === y;
              const isGoal = GOAL_X === x && GOAL_Y === y;

              return (
                <div
                  key={idx}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                    isRobot
                      ? "bg-violet-500 shadow-md shadow-violet-500/50 scale-105 z-10"
                      : isGoal
                      ? "bg-amber-500/20 border-2 border-dashed border-amber-400 animate-pulse"
                      : "bg-slate-950 border border-slate-850/80"
                  }`}
                >
                  {isRobot ? (
                    <span className="text-xl">🤖</span>
                  ) : isGoal ? (
                    <span className="text-xl">🔋</span>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="text-[11px] text-slate-500 font-mono text-center mt-4">
            Robot posición: (x: {robotX}, y: {robotY}) • Batería: ({GOAL_X}, {GOAL_Y})
          </div>
        </div>
      </div>
    </div>
  );
}
