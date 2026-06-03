import { useState, useEffect } from "react";
import { Server, Users, RefreshCw, BarChart2, ShieldAlert } from "lucide-react";

interface CloudServer {
  id: number;
  ip: string;
  load: number; // 0 to 100
  status: "ONLINE" | "OVERLOADED" | "OFFLINE";
}

export default function CloudSimulator() {
  const [servers, setServers] = useState<CloudServer[]>([
    { id: 1, ip: "10.0.0.10", load: 20, status: "ONLINE" },
  ]);
  const [loadBalancerOn, setLoadBalancerOn] = useState(false);
  const [requestCount, setRequestCount] = useState(0);

  // Auto handle load digestion over time (servers cool down)
  useEffect(() => {
    const timer = setInterval(() => {
      setServers((prev) =>
        prev.map((srv) => {
          if (srv.load <= 5) return { ...srv, load: 0, status: "ONLINE" };
          const newLoad = Math.max(0, srv.load - 8);
          return {
            ...srv,
            load: newLoad,
            status: newLoad >= 85 ? "OVERLOADED" : "ONLINE",
          };
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const triggerRequests = (count: number) => {
    setRequestCount((prev) => prev + count);

    setServers((currentServers) => {
      const updated = [...currentServers];
      if (updated.length === 0) return updated;

      // If Load Balancer is active, distribute evenly.
      if (loadBalancerOn) {
        const addedLoadPerServer = Math.ceil((count * 15) / updated.length);
        return updated.map((srv) => {
          const nl = Math.min(100, srv.load + addedLoadPerServer);
          return { ...srv, load: nl, status: nl >= 85 ? "OVERLOADED" : "ONLINE" };
        });
      } else {
        // Without load balancer, everything hits the FIRST index server only!
        const nl = Math.min(100, updated[0].load + count * 15);
        updated[0] = {
          ...updated[0],
          load: nl,
          status: nl >= 85 ? "OVERLOADED" : "ONLINE",
        };
        return updated;
      }
    });
  };

  const scaleUp = () => {
    if (servers.length >= 4) return;
    const nextId = servers.length + 1;
    setServers([
      ...servers,
      { id: nextId, ip: `10.0.0.${10 + nextId * 10}`, load: 0, status: "ONLINE" },
    ]);
  };

  const scaleDown = () => {
    if (servers.length <= 1) return;
    setServers(servers.slice(0, -1));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-6" id="cloud-sim">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-rose-400 font-sans tracking-tight">
            ☁️ Simulador de Cloud Computing y Carga Adaptativa
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Descubre cómo los gigantes de internet manejan millones de usuarios escalando recursos virtuales en tiempo real.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-rose-950/40 border border-rose-900/50 px-3 py-1.5 rounded-full text-xs text-rose-400">
          <Server className="w-3.5 h-3.5" />
          <span>Servidores Virtuales, Load Balancers y Escalabilidad</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Interactive Control Board */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-2">
            <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider text-rose-400 font-mono">¿Qué es la Nuba (Cloud)?</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              No es un lugar físico en el cielo. La "Nube" simplemente representa <strong>computadoras y servidores remotos</strong> de alta potencia que alquilas a empresas grandes.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Cuando juegas Fortnite o ves Netflix, millones de personas acceden a la vez. Si solo hubiera un servidor, se apagaría por sobrecarga. Con la nube, podemos **escalar** (crear clones de los servidores) en segundos.
            </p>
          </div>

          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">1. CONTROL DE ESCALADO AUTOMÁTICO</span>
            <div className="flex gap-2">
              <button
                onClick={scaleUp}
                disabled={servers.length >= 4}
                className="flex-1 bg-slate-900 hover:bg-slate-850 hover:text-emerald-300 border border-slate-800 disabled:opacity-40 text-slate-300 font-bold text-xs py-2 px-3 rounded-lg cursor-pointer transition"
              >
                ➕ Clonar Servidor (+1 CPU)
              </button>
              <button
                onClick={scaleDown}
                disabled={servers.length <= 1}
                className="flex-1 bg-slate-900 hover:bg-slate-850 hover:text-red-300 border border-slate-800 disabled:opacity-40 text-slate-300 font-bold text-xs py-2 px-3 rounded-lg cursor-pointer transition"
              >
                ➖ Eliminar Servidor (-1 CPU)
              </button>
            </div>
          </div>

          {/* Load Balancer switch */}
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">2. REPARTIDOR DE TRÁFICO (LOAD BALANCER)</span>
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-xs font-semibold text-slate-200">Balanceador de Carga</h5>
                <p className="text-[10px] text-slate-400">Distribuye usuarios de forma equitativa.</p>
              </div>
              <button
                onClick={() => setLoadBalancerOn(!loadBalancerOn)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  loadBalancerOn
                    ? "bg-rose-500 text-slate-950 font-black"
                    : "bg-slate-850 text-slate-400 border border-slate-800"
                }`}
              >
                {loadBalancerOn ? "ACTIVO ✅" : "INACTIVO ❌"}
              </button>
            </div>
          </div>

          {/* Trigger Traffic Buttons */}
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">3. SIMULAR VISITAS DE USUARIOS</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => triggerRequests(1)}
                className="bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 hover:text-rose-200 text-xs py-2.5 rounded-lg font-bold cursor-pointer transition active:scale-95"
              >
                👥 Enviar +1 Usuario
              </button>
              <button
                onClick={() => triggerRequests(5)}
                className="bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/50 text-rose-300 hover:text-rose-100 text-xs py-2.5 rounded-lg font-bold cursor-pointer transition active:scale-95"
              >
                🔥 Enviar ráfaga (+5)
              </button>
            </div>
          </div>
        </div>

        {/* Right Server Farms Map Visual */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between min-h-[380px]">
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-600 mb-6">
            <span>DATA CENTER DE LA NUBE</span>
            <span>Total consultorías recibidas: {requestCount}</span>
          </div>

          {/* Schematic Diagram of servers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 items-center justify-center">
            {servers.map((srv, idx) => {
              const isFirstAndUntreated = idx === 0 && !loadBalancerOn;
              return (
                <div
                  key={srv.id}
                  className={`bg-slate-900 border p-4.5 rounded-xl space-y-3 relative transition-all ${
                    srv.status === "OVERLOADED"
                      ? "border-red-500 shadow-md shadow-red-950/20"
                      : "border-slate-800"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Server className={`w-5 h-5 ${srv.status === "OVERLOADED" ? "text-red-500 animate-bounce" : "text-slate-400"}`} />
                      <span className="text-xs font-bold text-slate-300">Server #{srv.id}</span>
                    </div>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      srv.status === "OVERLOADED"
                        ? "bg-red-950/50 text-red-400 border border-red-900/40"
                        : "bg-slate-950 text-slate-400"
                    }`}>
                      {srv.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                      <span>Consumo CPU:</span>
                      <span className={srv.status === "OVERLOADED" ? "text-red-400 font-bold" : "text-slate-300"}>
                        {srv.load}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-850">
                      <div
                        className={`h-full transition-all duration-300 ${
                          srv.load >= 85
                            ? "bg-red-500"
                            : srv.load >= 50
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                        }`}
                        style={{ width: `${srv.load}%` }}
                      ></div>
                    </div>
                  </div>

                  <span className="text-[9px] font-mono text-slate-500 block">IP: {srv.ip}</span>

                  {isFirstAndUntreated && (
                    <div className="absolute -top-3 -right-2 bg-red-950 border border-red-800 text-[8px] font-mono text-red-300 font-bold px-1.5 py-0.5 rounded uppercase">
                      Recibe todo el peso ⚠️
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Education Prompt alert */}
          <div className="mt-6">
            {!loadBalancerOn && servers.length > 1 ? (
              <div className="bg-red-950/35 border border-red-900/50 p-3 rounded-xl flex items-center gap-2.5 text-xs text-red-300">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                <span>
                  <strong>¡Cuello de botella!</strong> Tienes múltiples servidores pero el <strong>Balanceador está Inactivo</strong>. Todo el tráfico se acumula en el Server #1, sobrecargándolo absurdamente. ¡Actívalo arriba!
                </span>
              </div>
            ) : loadBalancerOn && servers.length > 1 ? (
              <div className="bg-emerald-950/35 border border-emerald-900/50 p-3 rounded-xl flex items-center gap-2.5 text-xs text-emerald-300">
                <span>
                  <strong>¡Perfecto equilibrio!</strong> Con el <strong>Balanceador de Carga Activo</strong>, los clanes de servidores cooperan dividiéndose el trabajo equitativamente. ¡Tu aplicación nunca caerá!
                </span>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-805 rounded-xl p-3 text-center text-xs text-slate-400 font-sans">
                💡 Intenta enviar una <strong>Ráfaga (+5)</strong> varias veces seguidas y mira cómo la CPU del Server #1 llega rápido al 100%. Luego agrega servidores y activa el balanceador.
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
