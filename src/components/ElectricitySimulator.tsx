import { useState, useEffect } from "react";
import { Zap, ToggleLeft, ToggleRight, Radio, Award } from "lucide-react";

export default function ElectricitySimulator() {
  const [isBaseOn, setIsBaseOn] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);

  // Animate electrical electrons flowing through SVG
  useEffect(() => {
    let interval: any;
    if (isBaseOn) {
      interval = setInterval(() => {
        setCurrentProgress((prev) => (prev + 4) % 100);
      }, 50);
    } else {
      setCurrentProgress(0);
    }
    return () => clearInterval(interval);
  }, [isBaseOn]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl overflow-hidden" id="electricity-sim">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-amber-400 font-sans tracking-tight">
            ⚡ Simulador de Transistores y Principios Eléctricos
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Mira cómo la electricidad se convierte en información digital (0 y 1).
          </p>
        </div>
        <div className="flex items-center gap-2 bg-amber-950/40 border border-amber-900/50 px-3 py-1.5 rounded-full text-xs text-amber-300">
          <Zap className="w-3.5 h-3.5 animate-pulse" />
          <span>Voltaje Analógico ➡️ Código Binario</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Control Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
            <h4 className="font-semibold text-slate-200 text-sm">💡 ¿Cómo funciona un Transistor?</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Es el bloque constructor de toda la tecnología. No es más que un
              <strong> interruptor ultra veloz de electricidad</strong>. Tiene tres conexiones:
            </p>
            <ul className="text-xs space-y-2 text-slate-300 pl-2 border-l border-amber-500/30">
              <li>🔋 <strong>Colector (Entrada):</strong> Recibe corriente constante.</li>
              <li>⚡ <strong>Base (Controlador):</strong> Como una llave de agua. Si le aplicamos corriente (Base = 1), deja pasar energía.</li>
              <li>🔌 <strong>Emisor (Salida):</strong> Deja salir voltaje.</li>
            </ul>
          </div>

          <div className="bg-slate-950 p-5 border border-slate-800 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs uppercase tracking-wider font-mono text-slate-400">
              Corriente de Control (Base)
            </span>
            <button
              onClick={() => setIsBaseOn(!isBaseOn)}
              id="toggle-base-btn"
              className={`flex items-center gap-3 px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 transform active:scale-95 ${
                isBaseOn
                  ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 cursor-pointer"
                  : "bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              }`}
            >
              {isBaseOn ? (
                <>
                  <ToggleRight className="w-6 h-6" />
                  <span>ENCENDIDO (Luz Base = ON / 5V)</span>
                </>
              ) : (
                <>
                  <ToggleLeft className="w-6 h-6 text-slate-500" />
                  <span>APAGADO (Luz Base = OFF / 0V)</span>
                </>
              )}
            </button>
            <div className="text-center">
              <div className="text-3xl font-mono font-bold tracking-widest text-slate-100">
                BIT = {isBaseOn ? <span className="text-amber-400 animate-pulse">1</span> : <span className="text-slate-600">0</span>}
              </div>
              <p className="text-[11px] text-slate-500 mt-1 font-mono">
                {isBaseOn ? "⚡ Voltaje Alto (5 Volts)" : "📭 Voltaje Bajo (0 Volts)"}
              </p>
            </div>
          </div>
        </div>

        {/* Visual Circuit Simulation */}
        <div className="lg:col-span-7 bg-slate-950 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between items-center relative min-h-[300px]">
          <div className="absolute top-4 left-4 text-xs font-mono text-slate-600">
            ESQUEMA DEL CIRCUITO ELECTRÓNICO
          </div>

          <div className="w-full flex justify-around items-center h-full my-4 relative">
            {/* Battery / Source */}
            <div className="flex flex-col items-center gap-1.5 bg-slate-900 border border-slate-700/80 p-4 rounded-xl z-10 w-24">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-[10px] font-mono font-bold tracking-wide text-slate-400">BATERÍA (5V)</span>
              <span className="text-xl">🔋</span>
            </div>

            {/* SVG Wires with flowing electrons */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minHeight: "150px" }}>
              {/* Battery to Transistor Line */}
              <path
                d="M 96,75 L 190,75"
                stroke="#334155"
                strokeWidth="4"
                fill="none"
              />
              {/* Electron stream battery to transistor */}
              {isBaseOn && (
                <circle
                  cx={96 + (currentProgress * 0.94)}
                  cy="75"
                  r="5"
                  fill="#f59e0b"
                  filter="drop-shadow(0 0 4px #fbbf24)"
                />
              )}

              {/* Transistor to Bulb Line */}
              <path
                d="M 230,75 L 310,75"
                stroke={isBaseOn ? "#f59e0b" : "#334155"}
                strokeWidth="4"
                fill="none"
                className="transition-colors duration-300"
              />
              {/* Electron stream transistor to bulb */}
              {isBaseOn && (
                <circle
                  cx={230 + (currentProgress * 0.8)}
                  cy="75"
                  r="5"
                  fill="#fbbf24"
                  filter="drop-shadow(0 0 4px #fbbf24)"
                />
              )}

              {/* Control Base Wire */}
              <path
                d="M 210,140 L 210,90"
                stroke={isBaseOn ? "#38bdf8" : "#334155"}
                strokeWidth="3"
                fill="none"
                className="transition-colors duration-300"
              />
              {isBaseOn && (
                <circle
                  cx="210"
                  cy={140 - (currentProgress * 0.5)}
                  r="4"
                  fill="#38bdf8"
                />
              )}
            </svg>

            {/* Transistor Switch Component */}
            <div
              className={`relative flex flex-col items-center justify-center p-3.5 rounded-xl border z-10 w-24 transition-all duration-300 ${
                isBaseOn
                  ? "bg-amber-950/60 border-amber-400 text-amber-200"
                  : "bg-slate-900 border-slate-700/80 text-slate-400"
              }`}
            >
              <div className="absolute -bottom-6 text-[10px] font-mono text-slate-500">BASE CONTROL</div>
              <span className="text-xs font-bold leading-none">TRANSISTOR</span>
              <span className="text-2xl my-1">💡</span>
              <div className="text-[10px] font-mono mt-1 font-bold">
                {isBaseOn ? "CONDUCENCIA" : "BLOQUEADO"}
              </div>
            </div>

            {/* Light Bulb Output */}
            <div className="flex flex-col items-center gap-1 z-10 w-24">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isBaseOn
                    ? "bg-amber-400/20 border-amber-400 text-amber-400 shadow-2xl shadow-amber-400/50 scale-105"
                    : "bg-slate-900 border-slate-800 text-slate-600"
                }`}
              >
                <Radio className={`w-8 h-8 ${isBaseOn ? "animate-pulse" : ""}`} />
              </div>
              <span className="text-[10px] font-mono font-bold text-slate-400 mt-2">RECEPTOR (FOCO)</span>
              <span className="text-xs font-semibold">
                {isBaseOn ? "ENCENDIDO = 1" : "APAGADO = 0"}
              </span>
            </div>
          </div>

          <div className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-center mt-6">
            <span className="text-slate-400 text-xs font-sans">
              ⚙️ <strong>En la computadora real:</strong> No hay bombillas, solo millones de transistores en escala nanométrica dentro de un chip. El foco encendido representa memoria que almacena un <strong>1</strong>.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
