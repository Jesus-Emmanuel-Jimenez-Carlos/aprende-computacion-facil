import { useState } from "react";
import {
  Zap,
  Hash,
  Cpu,
  Database,
  Globe,
  Cloud,
  CodeXml,
  BookOpen,
  User,
  Send,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Award,
  ChevronRight,
  RefreshCw,
  Rocket
} from "lucide-react";

import { AudienceType, AudienceProfile, LearningModule } from "./types";
import ElectricitySimulator from "./components/ElectricitySimulator";
import MathSimulator from "./components/MathSimulator";
import ArchitectureSimulator from "./components/ArchitectureSimulator";
import ProgrammingSimulator from "./components/ProgrammingSimulator";
import DatabaseSimulator from "./components/DatabaseSimulator";
import NetworkSimulator from "./components/NetworkSimulator";
import CloudSimulator from "./components/CloudSimulator";

const AUDIENCES: AudienceProfile[] = [
  {
    id: "child",
    label: "Niño / Primaria 🎒",
    emoji: "🎒",
    description: "Explicaciones con manzanas, caricaturas y analogías de fantasía divertidas.",
    tagline: "¡Aprende jugando como si fuera un videojuego de dragones y bloques!"
  },
  {
    id: "teen",
    label: "Joven / Prepa 🎮",
    emoji: "🎮",
    description: "Analogías modernas sobre Minecraft, redes sociales, código y memes sanos.",
    tagline: "Fundamentos tecnológicos explicados con onda y sin aburrimiento."
  },
  {
    id: "adult",
    label: "Adulto Principiante 💼",
    emoji: "💼",
    description: "Directo al grano, con analogías del hogar, coches, cocina u oficios reales.",
    tagline: "Empodérate entendiendo la ingeniería detrás del internet para tu carrera o vida."
  },
  {
    id: "expert",
    label: "Estudiante / Experto 🧠",
    emoji: "🧠",
    description: "Usa rigor técnico, términos reales como encapsulación y lógica, pero de forma ágil.",
    tagline: "Sintetiza la ciencia de la computación con terminología técnica precisa."
  }
];

const MODULES: LearningModule[] = [
  {
    id: "electricity",
    title: "⚡ Principios Eléctricos y Electrónicos",
    shortTitle: "Principios Eléctricos",
    icon: "Zap",
    description: "Cómo la corriente física se convierte en información binaria (ceros y unos) usando micro-interruptores llamados transistores.",
    colorClass: "amber",
    gradientClass: "from-amber-500/10 to-amber-500/5",
    coreQuestion: "¿Cómo logra un transistor físico representar información digital?"
  },
  {
    id: "math",
    title: "➕ Matemáticas y Compuertas Lógicas",
    shortTitle: "Matemáticas y Lógica",
    icon: "Hash",
    description: "Aprende el sistema de números binarios y cómo combinar corrientes usando las compuertas lógicas (AND, OR, XOR, NOT).",
    colorClass: "sky",
    gradientClass: "from-sky-500/10 to-sky-500/5",
    coreQuestion: "¿Por qué las computadoras usan binario en lugar de decimal ordinario?"
  },
  {
    id: "architecture",
    title: "🧠 Arquitectura de la Computadora (CPU)",
    shortTitle: "Arquitectura CPU",
    icon: "Cpu",
    description: "El cerebro electrónico. Cómo la Unidad Central de Procesamiento (CPU) lee, descodifica y ejecuta instrucciones de la memoria.",
    colorClass: "teal",
    gradientClass: "from-teal-500/10 to-teal-500/5",
    coreQuestion: "¿Qué hace exactamente el ciclo Buscar-Decodificar-Ejecutar en la CPU?"
  },
  {
    id: "programming",
    title: "🤖 Algoritmia y Programación",
    shortTitle: "Programación Sencilla",
    icon: "CodeXml",
    description: "Cómo escribir secuencias ordenadas de pasos (algoritmos) para que una máquina resuelva tareas inteligentes paso a paso.",
    colorClass: "violet",
    gradientClass: "from-violet-500/10 to-violet-500/5",
    coreQuestion: "¿Qué es un algoritmo y por qué las computadoras necesitan instrucciones tan específicas?"
  },
  {
    id: "databases",
    title: "🗄️ Bases de Datos Relacionales",
    shortTitle: "Bases de Datos",
    icon: "Database",
    description: "La memoria permanente. Cómo se organiza la información mundial mediante tablas conectadas llamadas bases de datos SQL.",
    colorClass: "emerald",
    gradientClass: "from-emerald-500/10 to-emerald-500/5",
    coreQuestion: "¿Cuál es la diferencia entre una hoja de Excel normal y una Base de Datos SQL Relacional?"
  },
  {
    id: "networks",
    title: "🌐 Redes de Computadoras e Internet",
    shortTitle: "Redes e Internet",
    icon: "Globe",
    description: "La gran telaraña. Cómo viajan los paquetes de datos por cables mundiales guiados por enrutadores y direcciones IP/DNS.",
    colorClass: "indigo",
    gradientClass: "from-indigo-500/10 to-indigo-500/5",
    coreQuestion: "¿Qué pasa detalladamente en milisegundos cuando escribo google.com en mi navegador?"
  },
  {
    id: "cloud",
    title: "☁️ Nube y Cloud Computing",
    shortTitle: "Computación en la Nube",
    icon: "Cloud",
    description: "Sistemas distribuidos. Cómo las páginas resisten billones de visitas multiplicando servidores en cuestión de milisegundos.",
    colorClass: "rose",
    gradientClass: "from-rose-500/10 to-rose-500/5",
    coreQuestion: "¿Qué significa realmente la Computación en la Nube y por qué la usamos hoy?"
  }
];

export default function App() {
  const [activeAudience, setActiveAudience] = useState<AudienceType>("teen");
  const [activeModuleId, setActiveModuleId] = useState<LearningModule["id"]>("electricity");
  const [customQuestion, setCustomQuestion] = useState("");
  const [tutorReply, setTutorReply] = useState<string | null>(null);
  const [loadingTutor, setLoadingTutor] = useState(false);

  const activeModule = MODULES.find((m) => m.id === activeModuleId) || MODULES[0];
  const activeAudienceProfile = AUDIENCES.find((a) => a.id === activeAudience) || AUDIENCES[1];

  // Helper dictionary to dynamically load Lucide Icons
  const renderModuleIcon = (iconName: string, color: string) => {
    const props = { className: `w-5 h-5 text-${color}-400` };
    switch (iconName) {
      case "Zap": return <Zap {...props} />;
      case "Hash": return <Hash {...props} />;
      case "Cpu": return <Cpu {...props} />;
      case "Database": return <Database {...props} />;
      case "Globe": return <Globe {...props} />;
      case "Cloud": return <Cloud {...props} />;
      case "CodeXml": return <CodeXml {...props} />;
      default: return <BookOpen {...props} />;
    }
  };

  // Call the server API for Teo the tutor
  const askTutor = async (questionText: string) => {
    if (!questionText.trim() || loadingTutor) return;
    setLoadingTutor(true);
    setTutorReply(null);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          moduleName: activeModule.title,
          audience: activeAudience,
          question: questionText
        })
      });

      const data = await response.json();
      if (data.reply) {
        setTutorReply(data.reply);
      } else if (data.error) {
        setTutorReply(`⚠️ Hubo un detalle: ${data.error}`);
      }
    } catch (err: any) {
      setTutorReply(`⚠️ No pudimos conectar con Teo: ${err.message}`);
    } finally {
      setLoadingTutor(false);
    }
  };

  const handleCustomQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askTutor(customQuestion);
  };

  // Fast format simple Markdown into gorgeous readable widgets
  const renderMarkdown = (text: string) => {
    return text.split("\n").map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("###")) {
        return (
          <h4 key={idx} className="text-sm font-bold text-slate-100 mt-4 mb-2 border-b border-slate-800 pb-1 flex items-center gap-1.5 font-sans">
            <span className="w-1.5 h-3 bg-indigo-500 rounded-sm"></span>
            {trimmed.replace("###", "")}
          </h4>
        );
      }
      if (trimmed.startsWith("##")) {
        return (
          <h3 key={idx} className="text-base font-bold text-amber-400 mt-5 mb-2 font-sans">
            {trimmed.replace("##", "")}
          </h3>
        );
      }
      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        return (
          <li key={idx} className="text-xs text-slate-300 ml-5 list-disc my-1.5 font-sans">
            {styleFormattedText(trimmed.substring(1).trim())}
          </li>
        );
      }
      if (trimmed === "") {
        return <div key={idx} className="h-2"></div>;
      }
      return (
        <p key={idx} className="text-xs text-slate-350 leading-relaxed my-2 font-sans">
          {styleFormattedText(trimmed)}
        </p>
      );
    });
  };

  const styleFormattedText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="text-slate-100 font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return (
          <span key={i} className="italic text-slate-400 font-sans">
            {part.slice(1, -1)}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col justify-between" id="app-root">
      
      {/* HEADER SECTION */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-1.5">
                Explorador de Computación
                <span className="text-[10px] bg-slate-900 border border-slate-800 text-indigo-400 px-1.5 py-0.5 rounded font-mono font-bold">V1.0</span>
              </h1>
              <p className="text-[11px] text-slate-400 font-medium">Escuela Interactiva de Tecnología para Principiantes y mentes curiosas</p>
            </div>
          </div>

          {/* GitHub deploy and share tip */}
          <div className="flex items-center gap-1.5 bg-slate-900/60 border border-slate-800 px-3/1.5 py-1.5 rounded-full text-xs text-slate-350">
            <Award className="w-3.5 h-3.5 text-indigo-400" />
            <span>Código listo para Exportar a tu GitHub 🚀</span>
          </div>
        </div>
      </header>

      {/* CORE HERO BANNER */}
      <section className="bg-slate-950 border-b border-slate-905 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-slate-900/50 border border-slate-850 p-5 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400">PASO 1: CONFIGURA TU NIVEL</span>
              <h2 className="text-xl font-bold font-sans text-slate-100">¿Quién eres tú o con qué tono quieres aprender hoy?</h2>
              <p className="text-xs text-slate-400">
                La tecnología no es aburrida, solo depende de cómo la expliquemos. Elige tu perfil de aprendizaje y Teo (nuestro tutor IA) adaptará dinámicamente todo el marco educativo para ti.
              </p>
            </div>

            {/* Profile buttons bar */}
            <div className="grid grid-cols-2 sm:flex gap-2 w-full md:w-auto">
              {AUDIENCES.map((aud) => (
                <button
                  key={aud.id}
                  onClick={() => {
                    setActiveAudience(aud.id);
                    setTutorReply(null); // Reset tutor discussion
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                    activeAudience === aud.id
                      ? "bg-slate-100 text-slate-950 border-white shadow-xl scale-102 transform font-bold"
                      : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850"
                  }`}
                  title={aud.description}
                >
                  <span className="text-lg">{aud.emoji}</span>
                  <span>{aud.label.split(" / ")[0]}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-2">
            <span className="text-[11px] text-slate-500 italic">
              ✨ Nivel Activo: <strong>{activeAudienceProfile.label}</strong> — "{activeAudienceProfile.tagline}"
            </span>
          </div>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDEBAR: Modules Switch - Left 3 columns */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-slate-900/50 border border-slate-850 rounded-2xl p-4 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span>UNIDADES DE APRENDIZAJE (7)</span>
            </h3>
            
            <div className="flex flex-col gap-1.5">
              {MODULES.map((mod) => {
                const isActive = activeModuleId === mod.id;
                return (
                  <button
                    key={mod.id}
                    onClick={() => {
                      setActiveModuleId(mod.id);
                      setTutorReply(null);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-slate-100 text-slate-950 border-white font-bold shadow-md"
                        : "bg-slate-900 border-slate-850 text-slate-350 hover:bg-slate-850 hover:text-slate-100"
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg ${isActive ? "bg-slate-900/10 text-slate-950" : "bg-slate-950"}`}>
                      {renderModuleIcon(mod.icon, isActive ? "slate" : mod.colorClass)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-semibold block truncate leading-tight">{mod.shortTitle}</span>
                      <span className="text-[9px] text-slate-550 block truncate leading-none mt-0.5 uppercase tracking-wide">
                        Tema {mod.shortTitle.split(" ")[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Module fast status info */}
          <div className="bg-slate-900/20 border border-slate-900 p-4 rounded-2xl text-xs space-y-2.5">
            <h4 className="font-bold text-slate-300 font-sans">🎓 ¿Cómo estudiar este tema?</h4>
            <ol className="list-decimal pl-4.5 space-y-1.5 text-[11px] text-slate-400">
              <li>Lee el objetivo del tema activo.</li>
              <li>Prueba el **Simulador Interactivo** arrastrando corrientes o sumando bits.</li>
              <li>Revisa la guía o hazle preguntas a tu tutor **Teo** para resolver tus dudas.</li>
            </ol>
          </div>
        </div>

        {/* WORKSPACE AREA: Simulator & Tutoring - Right 9 columns */}
        <div className="lg:col-span-9 space-y-8">
          
          {/* Module Title card header */}
          <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-6 relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 bg-radial from-slate-800/10 to-transparent pointer-events-none`}></div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">UNIDAD ACTIVA</span>
            <h2 className="text-2xl font-black tracking-tight text-white mt-1">{activeModule.title}</h2>
            <p className="text-xs text-slate-350 mt-1.5 max-w-3xl leading-relaxed">{activeModule.description}</p>
          </div>

          {/* SIMULATOR RENDERER SECTION */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                <span>Simulador de Práctica Sensorial</span>
              </h3>
              <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2.5 py-0.5 rounded-full border border-indigo-900/50">Interactivo</span>
            </div>

            {activeModuleId === "electricity" && <ElectricitySimulator />}
            {activeModuleId === "math" && <MathSimulator />}
            {activeModuleId === "architecture" && <ArchitectureSimulator />}
            {activeModuleId === "programming" && <ProgrammingSimulator />}
            {activeModuleId === "databases" && <DatabaseSimulator />}
            {activeModuleId === "networks" && <NetworkSimulator />}
            {activeModuleId === "cloud" && <CloudSimulator />}
          </section>

          {/* AI TUTOR CHAT WINDOW */}
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
            <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-slate-805 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-950 border border-indigo-800/60 flex items-center justify-center">
                  <span className="text-lg">🤖</span>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                    Hablador con Teo, tu Tutor Inteligente
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Adaptado al modo: <strong className="text-indigo-400 uppercase">{activeAudienceProfile.label}</strong>
                  </p>
                </div>
              </div>
              <div className="text-[11px] font-mono text-slate-500">
                Impulsado por Gemini 3.5 Flash ✨
              </div>
            </div>

            {/* Answer Box block */}
            <div className="bg-slate-950 rounded-2xl p-5 border border-slate-850 min-h-[160px] flex flex-col justify-between">
              {tutorReply ? (
                <div className="prose prose-invert max-w-none prose-sm leading-relaxed text-slate-300">
                  {renderMarkdown(tutorReply)}
                </div>
              ) : loadingTutor ? (
                <div className="flex flex-col items-center justify-center h-40 gap-3 text-center">
                  <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                  <p className="text-xs text-slate-400 font-mono">Teo está ideando una analogía fascinante y lúdica para ti...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center max-w-md mx-auto space-y-2">
                  <span className="text-3xl text-indigo-400">👋</span>
                  <h4 className="font-bold text-slate-200 text-xs">¿Tienes alguna pregunta para Teo?</h4>
                  <p className="text-[11px] text-slate-400 font-sans leading-normal">
                    Haz clic en una de las sugerencias rápidas abajo o escribe una pregunta para que Teo te explique con juegos o ejemplos de la vida real.
                  </p>
                </div>
              )}

              {tutorReply && !loadingTutor && (
                <div className="flex justify-end mt-4 border-t border-slate-850 pt-3">
                  <button
                    onClick={() => {
                      setTutorReply(null);
                      setCustomQuestion("");
                    }}
                    className="text-[10px] text-slate-500 hover:text-slate-300 font-mono uppercase tracking-wide cursor-pointer flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Limpiar pizarra escolar</span>
                  </button>
                </div>
              )}
            </div>

            {/* Suggested quick questions */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">💡 SUGERENCIAS RÁPIDAS (HAZ CLIC EN UNA):</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setCustomQuestion(activeModule.coreQuestion);
                    askTutor(activeModule.coreQuestion);
                  }}
                  disabled={loadingTutor}
                  className="bg-slate-950/80 hover:bg-slate-850 border border-slate-850 p-2.5 rounded-xl text-left text-xs text-indigo-300 hover:text-indigo-100 cursor-pointer flex items-center justify-between transition-colors font-medium"
                >
                  <span className="truncate">{activeModule.coreQuestion}</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 ml-1.5" />
                </button>

                <button
                  onClick={() => {
                    const q2 = `Dibuja una analogía graciosa para entender ${activeModule.shortTitle}`;
                    setCustomQuestion(q2);
                    askTutor(q2);
                  }}
                  disabled={loadingTutor}
                  className="bg-slate-950/80 hover:bg-slate-850 border border-slate-850 p-2.5 rounded-xl text-left text-xs text-indigo-300 hover:text-indigo-100 cursor-pointer flex items-center justify-between transition-colors font-medium"
                >
                  <span className="truncate">Analogía divertida para entender esto</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 ml-1.5" />
                </button>
              </div>
            </div>

            {/* Custom Input Form */}
            <form onSubmit={handleCustomQuestionSubmit} className="flex gap-2">
              <input
                type="text"
                placeholder={`Pregunta lo que sea sobre ${activeModule.shortTitle} (ej: ¿Cuáles son las partes básicas?)...`}
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                disabled={loadingTutor}
                className="flex-1 bg-slate-950 border border-slate-850 px-4 py-3 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={loadingTutor || !customQuestion.trim()}
                className="bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 text-slate-950 font-bold text-xs px-5 py-3 rounded-xl flex items-center gap-1.5 cursor-pointer transform active:scale-95 transition-all shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Preguntar</span>
              </button>
            </form>
          </section>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950 py-5 mt-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="text-slate-550 text-[11px] font-sans">
            © 2026 Explorador de Computación • Educando desde los transistores hasta la nube virtual.
          </div>
          <div className="flex gap-4 text-[11px] text-indigo-400 font-sans">
            <span className="hover:underline">100% Código Abierto</span>
            <span className="text-slate-700">•</span>
            <span className="hover:underline">Exportable a tu GitHub</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
