import { useState } from "react";
import { Cpu, RotateCcw, Play, CornerDownRight, Database, Award } from "lucide-react";

interface Instruction {
  op: "LOAD" | "ADD" | "SUB" | "STORE";
  value: number;
  label: string;
}

export default function ArchitectureSimulator() {
  const code: Instruction[] = [
    { op: "LOAD", value: 5, label: "Carga el número 5 en el Registro" },
    { op: "ADD", value: 8, label: "Suma 8 al valor actual del Registro" },
    { op: "STORE", value: 2, label: "Guarda el acumulador en la celda RAM #2" },
    { op: "SUB", value: 3, label: "Resta 3 al valor actual del Registro" },
    { op: "STORE", value: 5, label: "Guarda el acumulador en la celda RAM #5" },
  ];

  const [pc, setPc] = useState<number>(0); // Program Counter
  const [accumulator, setAccumulator] = useState<number>(0);
  const [ram, setRam] = useState<number[]>([0, 0, 10, 0, 0, 0, 0, 0]);
  const [cycleStep, setCycleStep] = useState<"FETCH" | "DECODE" | "EXECUTE" | "IDLE">("IDLE");
  const [speedLog, setSpeedLog] = useState<string[]>(["Listo. Presiona 'Dar Paso' para iniciar la CPU."]);

  const resetAll = () => {
    setPc(0);
    setAccumulator(0);
    setRam([0, 0, 10, 0, 0, 0, 0, 0]);
    setCycleStep("IDLE");
    setSpeedLog(["CPU reseteada con éxito."]);
  };

  const executeStep = () => {
    if (pc >= code.length) {
      setSpeedLog((prev) => [...prev, "¡Programa completado! Presiona reiniciar."]);
      return;
    }

    const currentInstruction = code[pc];

    if (cycleStep === "IDLE") {
      setCycleStep("FETCH");
      setSpeedLog((prev) => [
        ...prev,
        `[FETCH] Buscando instrucción en la dirección #${pc}: ${currentInstruction.op} ${currentInstruction.value}`,
      ]);
    } else if (cycleStep === "FETCH") {
      setCycleStep("DECODE");
      setSpeedLog((prev) => [
        ...prev,
        `[DECODE] Descodificando operador: "${currentInstruction.op}" representa una acción y "${currentInstruction.value}" es el dato.`,
      ]);
    } else if (cycleStep === "DECODE") {
      setCycleStep("EXECUTE");

      // Execute logic
      let newVal = accumulator;
      const updatedRam = [...ram];

      switch (currentInstruction.op) {
        case "LOAD":
          newVal = currentInstruction.value;
          setAccumulator(newVal);
          break;
        case "ADD":
          newVal = accumulator + currentInstruction.value;
          setAccumulator(newVal);
          break;
        case "SUB":
          newVal = accumulator - currentInstruction.value;
          setAccumulator(newVal);
          break;
        case "STORE":
          updatedRam[currentInstruction.value] = accumulator;
          setRam(updatedRam);
          break;
      }

      setSpeedLog((prev) => [
        ...prev,
        `[EXECUTE] ¡Ejecutado! El acumulador ahora vale ${newVal}. RAM actualizada.`,
      ]);
    } else if (cycleStep === "EXECUTE") {
      setPc((prev) => prev + 1);
      setCycleStep("IDLE");
      setSpeedLog((prev) => [
        ...prev,
        `[CYCLE DONE] Program Counter incrementado. Apuntando a dirección #${pc + 1}.`,
      ]);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl" id="architecture-sim">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-teal-400 font-sans tracking-tight">
            🧠 Arquitectura de Computadoras: El Ciclo de la CPU
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Mira paso a paso cómo la Unidad de Control y la ALU (Unidad Aritmética) procesan instrucciones.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-teal-950/40 border border-teal-900/50 px-3 py-1.5 rounded-full text-xs text-teal-400">
          <Cpu className="w-3.5 h-3.5" />
          <span>Ciclo Fetch-Decode-Execute</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Memory & Code Registry - Left */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 relative">
            <h4 className="text-sm font-semibold text-teal-300 flex items-center gap-2 mb-3">
              <Database className="w-4 h-4" />
              <span>Memoria de Programa (Código)</span>
            </h4>
            <div className="space-y-1.5">
              {code.map((line, idx) => {
                const isActive = pc === idx;
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs transition-colors ${
                      isActive
                        ? "bg-teal-950/40 border-teal-500 text-teal-200 font-semibold"
                        : "bg-slate-900/40 border-slate-850 text-slate-400"
                    }`}
                  >
                    <span className="font-mono bg-slate-900 px-1.5 py-0.5 rounded text-slate-500">
                      #{idx}
                    </span>
                    <div className="flex-1">
                      <span className="font-mono uppercase font-bold text-slate-300">
                        {line.op} &nbsp; {line.value}
                      </span>
                      <p className="text-[10px] text-slate-500 leading-none mt-0.5 font-sans">{line.label}</p>
                    </div>
                    {isActive && <span className="text-[9px] px-1.5 py-0.5 bg-teal-500 text-slate-950 font-bold rounded">PC 👉</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-2">
            <button
              onClick={executeStep}
              className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-xs py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
            >
              <Play className="w-3.5 h-3.5" />
              <span>
                {cycleStep === "IDLE"
                  ? "Dar Paso: FETCH 🔍"
                  : cycleStep === "FETCH"
                  ? "Dar Paso: DECODIFICAR ⚙️"
                  : cycleStep === "DECODE"
                  ? "Dar Paso: EJECUTAR ⚡"
                  : "Finalizar paso actual ✔️"}
              </span>
            </button>
            <button
              onClick={resetAll}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs pb-1 py-2 px-3.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer"
              title="Reiniciar CPU"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* CPU Registers & ALU state - Right */}
        <div className="lg:col-span-7 bg-slate-950 rounded-xl p-5 border border-slate-800 flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            
            {/* Registers Pane */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h5 className="text-[10px] font-mono uppercase text-slate-500 font-bold mb-3">Registros de CPU</h5>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                  <span className="text-xs font-mono text-slate-400">Program Counter (PC):</span>
                  <span className="font-mono text-xs font-bold text-teal-400">#{pc}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                  <span className="text-xs font-mono text-slate-400">Accumulator (ACC):</span>
                  <span className="font-mono text-xs font-bold text-amber-400">{accumulator}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Estado Ciclo:</span>
                  <span className="text-[9px] font-mono px-2 py-0.5 bg-slate-950 border border-slate-800 text-teal-300 font-bold rounded">
                    {cycleStep}
                  </span>
                </div>
              </div>
            </div>

            {/* RAM Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h5 className="text-[10px] font-mono uppercase text-slate-500 font-bold mb-2">Memoria RAM</h5>
              <div className="grid grid-cols-4 gap-2">
                {ram.map((val, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center bg-slate-950 p-1.5 rounded-lg border border-slate-800"
                  >
                    <span className="text-[8px] font-mono text-slate-600">Celda #{idx}</span>
                    <span className="font-mono text-xs font-black text-slate-200">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fetch Decode Execute Visual cycle */}
          <div className="border border-slate-800 rounded-xl p-4 bg-slate-900/60 flex flex-col justify-end">
            <h5 className="text-[10px] font-mono font-bold uppercase text-slate-500 mb-3">CONSOLA DE MONITOREO</h5>
            <div className="bg-slate-950 rounded-lg p-3 h-32 overflow-y-auto font-mono text-[10px] leading-normal text-slate-400 space-y-1">
              {speedLog.slice(-5).map((log, lIdx) => (
                <div key={lIdx} className="flex items-start gap-1">
                  <CornerDownRight className="w-3 h-3 text-teal-500 mt-0.5 shrink-0" />
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
