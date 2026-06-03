import { useState, useEffect } from "react";
import { Globe, MapPin, Send, Laptop, Server, HelpCircle, HardDrive } from "lucide-react";

export default function NetworkSimulator() {
  const [destinationUrl, setDestinationUrl] = useState("wikipedia.org");
  const [packetState, setPacketState] = useState<"IDLE" | "TO_DNS" | "FROM_DNS" | "TO_SERVER" | "RECEIVING_HTML">("IDLE");
  const [ipAddress, setIpAddress] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>(["Listo para enviar una consulta web."]);
  const [stepTimer, setStepTimer] = useState<number>(0);

  const getIpForUrl = (url: string) => {
    const registry: Record<string, string> = {
      "wikipedia.org": "208.80.154.224",
      "google.com": "142.250.190.46",
      "minecraft.net": "13.107.246.40",
      "mi-escuela.edu": "192.168.42.100",
    };
    return registry[url] || "185.23.4.19";
  };

  const startRequest = () => {
    if (packetState !== "IDLE") return;
    setPacketState("TO_DNS");
    setIpAddress(null);
    setLogs([`💻 Iniciando solicitud para cargar: https://${destinationUrl}`]);
  };

  useEffect(() => {
    let timeout: any;
    
    if (packetState === "TO_DNS") {
      timeout = setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          `🗺️ Packet llegó al Servidor DNS. Preguntando: ¿Cuál es el IP de "${destinationUrl}"?`,
        ]);
        setPacketState("FROM_DNS");
      }, 1500);
    } 
    else if (packetState === "FROM_DNS") {
      timeout = setTimeout(() => {
        const resolvedIp = getIpForUrl(destinationUrl);
        setIpAddress(resolvedIp);
        setLogs((prev) => [
          ...prev,
          `🗺️ DNS responde: la dirección física (IP) de "${destinationUrl}" es ${resolvedIp}.`,
          `💻 La Laptop guarda el IP y envía el paquete de datos HTTP con destino IP: ${resolvedIp}.`,
        ]);
        setPacketState("TO_SERVER");
      }, 1500);
    } 
    else if (packetState === "TO_SERVER") {
      timeout = setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          `🌐 Paquete viaja por Routers de Fibra Óptica mundiales e ingresa al Servidor en "${ipAddress}".`,
          `🖥️ Servidor Web procesa la petición y prepara los archivos (HTML, CSS, JS).`,
        ]);
        setPacketState("RECEIVING_HTML");
      }, 1800);
    } 
    else if (packetState === "RECEIVING_HTML") {
      timeout = setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          `🎉 ¡Éxito! Archivos web descargados y dibujados en tu navegador. ¡Conexión segura establecida!`,
        ]);
      }, 1800);
    }

    return () => clearTimeout(timeout);
  }, [packetState]);

  const resetSimulator = () => {
    setPacketState("IDLE");
    setIpAddress(null);
    setLogs(["Listo para enviar otra consulta web."]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-6" id="network-sim">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-indigo-400 font-sans tracking-tight">
            🌐 Simulador de Redes y Tráfico de Internet
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Mira de forma interactiva cómo viaja un paquete de información por el planeta en milisegundos.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-950/40 border border-indigo-900/50 px-3 py-1.5 rounded-full text-xs text-indigo-400">
          <Globe className="w-3.5 h-3.5" />
          <span>IP, DNS, Routers y Protocolo HTTP</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Control Panel */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
            <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider text-indigo-400 font-mono">¿Cómo funciona Internet?</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Las laptops no saben qué significa names ingleses como "google.com". Para hablar, necesitan números de calle virtuales llamados <strong>Direcciones IP</strong>.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              El <strong>DNS (Domain Name System)</strong> es la libreta de contactos telefónica de Internet. Traduce textos a IPs para que los enrutadores puedan dirigir tus paquetes de datos.
            </p>
          </div>

          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-4">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">1. CONFIGURA LA URL</span>
            <div className="space-y-2">
              <label className="text-[11px] text-slate-400 block font-sans">Elige un sitio web de prueba:</label>
              <select
                value={destinationUrl}
                onChange={(e) => {
                  setDestinationUrl(e.target.value);
                  resetSimulator();
                }}
                disabled={packetState !== "IDLE"}
                className="w-full bg-slate-900 border border-slate-850 px-3 py-2 rounded-lg text-xs text-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="wikipedia.org">Wikipedia (wikipedia.org)</option>
                <option value="google.com">Google (google.com)</option>
                <option value="minecraft.net">Minecraft Server (minecraft.net)</option>
                <option value="mi-escuela.edu">Página Escolar (mi-escuela.edu)</option>
              </select>
            </div>

            <div className="flex gap-2.5">
              <button
                onClick={startRequest}
                disabled={packetState !== "IDLE"}
                className="flex-1 bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 text-slate-950 font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enviar Paquete</span>
              </button>
              <button
                onClick={resetSimulator}
                className="bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200 px-3 py-2 rounded-lg text-xs cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Console Monitor logs */}
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-2">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">📶 REGISTRO DE SEÑAL</span>
            <div className="bg-slate-900 rounded-lg p-3 h-28 overflow-y-auto font-mono text-[10px] leading-relaxed text-slate-300 space-y-1">
              {logs.map((log, lIdx) => (
                <div key={lIdx} className="border-l-2 border-indigo-500 pl-1.5">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Visual Sandbox */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between relative min-h-[350px]">
          <div className="absolute top-4 left-4 text-[10px] font-mono text-slate-600">MAPA RED GLOBAL DE DATOS</div>

          {/* Visual Network Nodes */}
          <div className="w-full flex justify-between items-center h-full my-8 relative">
            
            {/* Laptop Node */}
            <div className="flex flex-col items-center gap-1.5 bg-slate-900 border border-slate-800 p-3.5 rounded-xl z-10 w-24">
              <Laptop className="w-6 h-6 text-slate-300" />
              <span className="text-[9px] font-mono font-bold text-slate-400">TU LAPTOP</span>
              <span className="text-[8px] font-mono bg-slate-950 px-1 py-0.5 rounded text-indigo-300">IP: 192.168.1.15</span>
            </div>

            {/* Middle DNS and Router Node */}
            <div className="flex flex-col gap-12 z-10">
              
              {/* DNS Server */}
              <div className={`flex flex-col items-center gap-1.5 bg-slate-900 border p-3.5 rounded-xl w-24 transition-colors ${
                packetState === "TO_DNS" || packetState === "FROM_DNS" ? "border-indigo-400" : "border-slate-800"
              }`}>
                <MapPin className={`w-5 h-5 ${packetState === "TO_DNS" || packetState === "FROM_DNS" ? "text-indigo-400 animate-pulse" : "text-slate-500"}`} />
                <span className="text-[9px] font-mono font-bold text-slate-400">DNS SERVER</span>
                <span className="text-[8px] font-mono bg-slate-950 px-1 py-0.5 rounded text-indigo-400">IP: 8.8.8.8</span>
              </div>

              {/* Central Router */}
              <div className="flex flex-col items-center gap-1.5 bg-slate-900 border border-slate-800 p-3.5 rounded-xl w-24">
                <Globe className={`w-5 h-5 ${packetState === "TO_SERVER" ? "text-indigo-400 animate-spin" : "text-slate-500"}`} />
                <span className="text-[9px] font-mono font-bold text-slate-400">ROUTER FIBRA</span>
              </div>
            </div>

            {/* Target Destination Server */}
            <div className={`flex flex-col items-center gap-1.5 bg-slate-900 border p-3.5 rounded-xl z-10 w-24 transition-colors ${
              packetState === "RECEIVING_HTML" ? "border-emerald-400 shadow-lg shadow-emerald-950/40" : "border-slate-800"
            }`}>
              <Server className={`w-6 h-6 ${packetState === "RECEIVING_HTML" ? "text-emerald-400" : "text-slate-300"}`} />
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">WEB SERVER</span>
              <span className="text-[8px] font-mono bg-slate-950 px-1 py-0.5 rounded text-amber-300">
                {ipAddress ? ipAddress : "Procesador IP"}
              </span>
            </div>

            {/* SVG Packet path layers */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minHeight: "220px" }}>
              {/* Laptop to DNS Line */}
              <path d="M 96,110 L 160,50" stroke="#334155" strokeWidth="2" strokeDasharray="5" fill="none" />
              {packetState === "TO_DNS" && (
                <circle cx="128" cy="80" r="6" fill="#818cf8" filter="drop-shadow(0 0 6px #818cf8)" className="animate-pulse" />
              )}
              {packetState === "FROM_DNS" && (
                <circle cx="128" cy="80" r="6" fill="#34d399" filter="drop-shadow(0 0 6px #34d399)" className="animate-pulse" />
              )}

              {/* Laptop to Router */}
              <path d="M 96,110 L 160,170" stroke="#334155" strokeWidth="2" fill="none" />
              {packetState === "TO_SERVER" && (
                <circle cx="128" cy="140" r="6" fill="#818cf8" filter="drop-shadow(0 0 6px #818cf8)" />
              )}

              {/* Router to Web Server */}
              <path d="M 230,170 L 320,110" stroke="#334155" strokeWidth="2" fill="none" />
              {packetState === "RECEIVING_HTML" && (
                <circle cx="275" cy="140" r="6" fill="#10b981" filter="drop-shadow(0 0 6px #10b981)" />
              )}
            </svg>
          </div>

          <div className="w-full bg-slate-900 border border-slate-805 rounded-xl p-3 text-center">
            <span className="text-slate-400 text-xs font-sans">
              ℹ️ <strong>Hecho asombroso:</strong> Esta conversación entre tu Laptop, el DNS y el Servidor ocurre a la velocidad de la luz cruzando cables submarinos reales bajo el océano atlántico en menos de un abrir y cerrar de ojos (30 milisegundos).
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
