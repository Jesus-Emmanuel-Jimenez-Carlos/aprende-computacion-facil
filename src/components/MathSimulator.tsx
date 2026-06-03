import { useState } from "react";
import { HelpCircle, ChevronRight, Hash, Play, ClipboardList } from "lucide-react";

export default function MathSimulator() {
  // Binary state (4-bits: 8, 4, 2, 1)
  const [bits, setBits] = useState<number[]>([0, 1, 0, 1]);

  // Logic Gates state
  const [inputA, setInputA] = useState<number>(1);
  const [inputB, setInputB] = useState<number>(0);
  const [selectedGate, setSelectedGate] = useState<"AND" | "OR" | "XOR" | "NOT">("AND");

  // Calculate logic gate output
  const getGateOutput = () => {
    switch (selectedGate) {
      case "AND":
        return inputA && inputB ? 1 : 0;
      case "OR":
        return inputA || inputB ? 1 : 0;
      case "XOR":
        return inputA !== inputB ? 1 : 0;
      case "NOT":
        return inputA === 0 ? 1 : 0;
      default:
        return 0;
    }
  };

  const gateOutput = getGateOutput();

  // Binary total decimal sum
  const decimalTotal = bits[0] * 8 + bits[1] * 4 + bits[2] * 2 + bits[3] * 1;

  const toggleBit = (index: number) => {
    const updated = [...bits];
    updated[index] = updated[index] === 0 ? 1 : 0;
    setBits(updated);
  };

  // Truth table definitions
  const truthTables = {
    AND: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 0 },
      { a: 1, b: 0, out: 0 },
      { a: 1, b: 1, out: 1 },
    ],
    OR: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 1 },
    ],
    XOR: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 0 },
    ],
    NOT: [
      { a: 0, b: null, out: 1 },
      { a: 1, b: null, out: 0 },
    ],
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-8" id="math-sim">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-sky-400 font-sans tracking-tight">
            ➕ Matemáticas Fundamentales y Compuertas Lógicas
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Suma en binario como un robot y combina corrientes usando álgebra de Boole.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-sky-950/40 border border-sky-900/50 px-3 py-1.5 rounded-full text-xs text-sky-400">
          <Hash className="w-3.5 h-3.5" />
          <span>Binario, AND, OR, XOR y NOT</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* SECTION 1: BINARY COUNTER */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">PARTE 1</span>
              <h4 className="font-bold text-slate-200">El Idioma Binario (De 0 a 15)</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Las computadoras no usan números tradicionales del 0 al 9. Solo usan dos estados: apagado (0) y encendido (1).
              A cada dígito le asignamos el doble del valor anterior: <strong>8, 4, 2 y 1</strong>. ¡Haz clic en los bits de abajo para sumar!
            </p>

            {/* Bit Toggles */}
            <div className="flex justify-center gap-4 mb-6">
              {bits.map((bit, idx) => {
                const multiplier = [8, 4, 2, 1][idx];
                return (
                  <button
                    key={idx}
                    onClick={() => toggleBit(idx)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border w-16 transition-all duration-200 transform active:scale-95 cursor-pointer ${
                      bit === 1
                        ? "bg-sky-500/10 border-sky-400 text-sky-300 shadow-md shadow-sky-500/10"
                        : "bg-slate-900 border-slate-850 text-slate-500 hover:border-slate-700"
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Val: {multiplier}</span>
                    <span className="text-2xl font-mono font-black my-1">{bit}</span>
                    <span className="text-[9px] font-mono text-slate-400">
                      {bit === 1 ? "1 × " + multiplier : "0 × " + multiplier}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Math Board explanation */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <span className="text-[10px] font-mono text-slate-500 block uppercase mb-1">
              Fórmula de suma
            </span>
            <div className="text-xs font-mono text-slate-300">
              ({bits[0]} × 8) + ({bits[1]} × 4) + ({bits[2]} × 2) + ({bits[3]} × 1) =
            </div>
            <div className="text-3xl font-bold font-sans text-sky-400 mt-2">
              Decimal: {decimalTotal}
            </div>
            <p className="text-[11px] font-sans text-slate-400 mt-1">
              💡 Un byte completo tiene 8 de estos interruptores y puede representar hasta 255.
            </p>
          </div>
        </div>

        {/* SECTION 2: LOGIC GATES */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">PARTE 2</span>
              <h4 className="font-bold text-slate-200 font-sans">Compuertas Lógicas (Álgebra Booleana)</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Las compuertas lógicas son micro-circuitos que toman una o más señales de entrada y deciden el resultado.
              Representan operaciones lógicas fundamentales.
            </p>

            {/* GATE CHIP CONTAINER */}
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 mb-6 flex flex-col gap-4">
              {/* Selector */}
              <div className="flex justify-center gap-1.5 border-b border-slate-800 pb-3">
                {(["AND", "OR", "XOR", "NOT"] as const).map((gate) => (
                  <button
                    key={gate}
                    onClick={() => setSelectedGate(gate)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      selectedGate === gate
                        ? "bg-sky-500 text-slate-950 font-black"
                        : "bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"
                    }`}
                  >
                    {gate}
                  </button>
                ))}
              </div>

              {/* Input Switches and Interactive Graphic */}
              <div className="flex justify-around items-center gap-2 py-2">
                {/* Inputs Left */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">Entrada A:</span>
                    <button
                      onClick={() => setInputA(inputA === 0 ? 1 : 0)}
                      className={`w-9 py-1 rounded font-mono font-bold text-xs cursor-pointer ${
                        inputA === 1 ? "bg-green-500 text-slate-950" : "bg-red-500 text-white"
                      }`}
                    >
                      {inputA}
                    </button>
                  </div>
                  {selectedGate !== "NOT" && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-400">Entrada B:</span>
                      <button
                        onClick={() => setInputB(inputB === 0 ? 1 : 0)}
                        className={`w-9 py-1 rounded font-mono font-bold text-xs cursor-pointer ${
                          inputB === 1 ? "bg-green-500 text-slate-950" : "bg-red-500 text-white"
                        }`}
                      >
                        {inputB}
                      </button>
                    </div>
                  )}
                </div>

                {/* Gate Flow and Node */}
                <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="text-center font-mono">
                    <span className="text-[10px] text-slate-500 block">COMPUERTA</span>
                    <span className="font-black text-slate-200 text-sm">{selectedGate}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                  <div className="text-center font-mono">
                    <span className="text-[10px] text-slate-500 block font-sans">SALIDA</span>
                    <span
                      className={`text-base font-black px-2 py-0.5 rounded ${
                        gateOutput === 1 ? "text-green-400 bg-green-950/40" : "text-red-400 bg-red-950/40"
                      }`}
                    >
                      {gateOutput}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Truth Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
            <div className="text-xs font-sans text-slate-400 font-bold mb-2 flex items-center gap-1.5">
              <ClipboardList className="w-3.5 h-3.5 text-sky-400" />
              <span>Tabla de Verdad ({selectedGate})</span>
            </div>
            <div className="grid grid-cols-3 text-center border-b border-slate-800 pb-1 text-[10px] uppercase font-mono font-bold text-slate-500">
              <div>A</div>
              <div>{selectedGate === "NOT" ? "—" : "B"}</div>
              <div>Salida</div>
            </div>
            <div className="space-y-1.5 mt-2">
              {truthTables[selectedGate].map((row, idx) => {
                const isActive =
                  row.a === inputA &&
                  (selectedGate === "NOT" || row.b === inputB);
                return (
                  <div
                    key={idx}
                    className={`grid grid-cols-3 text-center py-1 rounded font-mono text-xs ${
                      isActive
                        ? "bg-sky-950/80 text-sky-300 font-bold border border-sky-800/60"
                        : "text-slate-400"
                    }`}
                  >
                    <div>{row.a}</div>
                    <div>{row.b === null ? "—" : row.b}</div>
                    <div className={row.out === 1 ? "text-green-400" : "text-red-400"}>
                      {row.out}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
