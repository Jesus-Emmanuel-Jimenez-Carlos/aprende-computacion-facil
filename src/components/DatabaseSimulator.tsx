import { useState } from "react";
import { Database, Search, PlusCircle, Trash2, ArrowRight } from "lucide-react";

interface UserRow {
  id: number;
  nombre: string;
  edad: number;
  pais: string;
}

interface OrderRow {
  id: number;
  userId: number;
  articulo: string;
  precio: number;
}

export default function DatabaseSimulator() {
  const [users, setUsers] = useState<UserRow[]>([
    { id: 1, nombre: "Sofía", edad: 12, pais: "México" },
    { id: 2, nombre: "Mateo", edad: 25, pais: "Colombia" },
    { id: 3, nombre: "Valentina", edad: 42, pais: "Chile" },
    { id: 4, nombre: "Hugo", edad: 9, pais: "España" },
  ]);

  const [orders, setOrders] = useState<OrderRow[]>([
    { id: 101, userId: 1, articulo: "🎮 Consola Retro", precio: 80 },
    { id: 102, userId: 2, articulo: "📚 Libro de Ciencia", precio: 25 },
    { id: 103, userId: 1, articulo: "🚲 Casco Seguridad", precio: 15 },
    { id: 104, userId: 3, articulo: "💻 Mouse Gamer", precio: 45 },
  ]);

  const [activeQuery, setActiveQuery] = useState<"ALL_USERS" | "KIDS" | "JOIN" | "CLEAN">("ALL_USERS");
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState(18);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const nextId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    setUsers([...users, { id: nextId, nombre: newName, edad: newAge, pais: "Perú" }]);
    setNewName("");
    setNewAge(18);
  };

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter((user) => user.id !== id));
    setOrders(orders.filter((order) => order.userId !== id)); // Cascading delete
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-6" id="database-sim">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-emerald-400 font-sans tracking-tight">
            🗄️ Simulador de Bases de Datos Relacionales (SQL)
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Aprende cómo las computadoras organizan, guardan y conectan millones de datos estructurados.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-900/50 px-3 py-1.5 rounded-full text-xs text-emerald-400">
          <Database className="w-3.5 h-3.5" />
          <span>Tablas, Filas y Relaciones (Keys)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Learn, Add & Query Controls */}
        <div className="lg:col-span-5 space-y-6">
          {/* Explanation panel */}
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-2">
            <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider text-emerald-400 family-mono">¿Qué es una Base de Datos?</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Es como un archivero digital gigantesco. En lugar de una hoja de cálculo simple, los datos se separan en **Tablas** independientes que se unen usando identificadores únicos llamados **Llaves Primarias (ID)**.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              Prueba a hacer clic en los botones de consulta (Query SQL) abajo para filtrar y unir las tablas automáticamente.
            </p>
          </div>

          {/* SQL Buttons Query Builder */}
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">CONSULTADOR SQL INTERACTIVO</span>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => setActiveQuery("ALL_USERS")}
                className={`py-2 px-3 rounded-lg text-xs font-mono text-left transition-colors flex justify-between items-center cursor-pointer ${
                  activeQuery === "ALL_USERS"
                    ? "bg-emerald-500 text-slate-950 font-black"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span>SELECT * FROM Usuarios;</span>
                <span className="text-[9px] uppercase px-1.5 py-0.5 bg-slate-950/20 text-slate-400 rounded">Ver todos</span>
              </button>

              <button
                onClick={() => setActiveQuery("KIDS")}
                className={`py-2 px-3 rounded-lg text-xs font-mono text-left transition-colors flex justify-between items-center cursor-pointer ${
                  activeQuery === "KIDS"
                    ? "bg-emerald-500 text-slate-950 font-black"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span>SELECT * FROM Usuarios WHERE edad &lt; 18;</span>
                <span className="text-[9px] uppercase px-1.5 py-0.5 bg-slate-950/20 text-slate-400 rounded">Menores de edad</span>
              </button>

              <button
                onClick={() => setActiveQuery("JOIN")}
                className={`py-2 px-3 rounded-lg text-xs font-mono text-left transition-colors flex justify-between items-center cursor-pointer ${
                  activeQuery === "JOIN"
                    ? "bg-emerald-500 text-slate-950 font-black"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span>SELECT * FROM Pedidos JOIN Usuarios;</span>
                <span className="text-[9px] uppercase px-1.5 py-0.5 bg-slate-950/20 text-slate-400 rounded border border-emerald-900/40">Unir tablas</span>
              </button>
            </div>
          </div>

          {/* Form to insert a user */}
          <form onSubmit={handleAddUser} className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">INSERTAR NUEVO USUARIO (INSERT INTO)</span>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Nombre (ej. Juan)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
              <input
                type="number"
                placeholder="Edad"
                value={newAge || ""}
                onChange={(e) => setNewAge(parseInt(e.target.value) || 0)}
                className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-slate-800 hover:bg-slate-700 hover:text-emerald-300 border border-slate-700 text-slate-300 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Ejecutar INSERT INTRO Usuarios...</span>
            </button>
          </form>
        </div>

        {/* Right Side: Tablas Visuals */}
        <div className="lg:col-span-7 bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-6">
          
          {/* Table 1: Usuarios */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-xs font-mono font-bold text-emerald-400">TABLA: Usuarios</span>
              <span className="text-[9px] font-mono text-slate-500">Cada renglón es una Entidad o Fila</span>
            </div>
            <div className="overflow-x-auto border border-slate-850 rounded-xl">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="py-2.5 px-3 text-amber-400">🔑 ID (Primary Key)</th>
                    <th className="py-2.5 px-3">nombre</th>
                    <th className="py-2.5 px-3">edad</th>
                    <th className="py-2.5 px-3">pais</th>
                    <th className="py-2.5 px-3 text-center">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {users.map((u) => {
                    // Check if matched by query
                    const isMatched =
                      activeQuery === "ALL_USERS" ||
                      (activeQuery === "KIDS" && u.edad < 18) ||
                      activeQuery === "JOIN";

                    return (
                      <tr
                        key={u.id}
                        className={`transition-colors ${
                          isMatched ? "bg-slate-900/60 text-slate-100" : "opacity-35 text-slate-600"
                        }`}
                      >
                        <td className="py-2.5 px-3 font-bold text-amber-500">#{u.id}</td>
                        <td className="py-2.5 px-3 font-sans font-medium">{u.nombre}</td>
                        <td className="py-2.5 px-3">{u.edad} años</td>
                        <td className="py-2.5 px-3 text-slate-400">{u.pais}</td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="text-red-500 hover:text-red-400 p-1 cursor-pointer inline-block"
                            title="Descartar de base de datos"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Pedidos / Relacional */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                <span>TABLA: Pedidos</span>
                <span className="text-[9px] uppercase font-bold tracking-wide text-amber-500 bg-amber-950/40 border border-amber-900/50 px-1 rounded">relacional</span>
              </span>
              <span className="text-[9px] font-mono text-slate-500">Unidos mediante la Llave Foránea (userId)</span>
            </div>
            
            <div className="overflow-x-auto border border-slate-850 rounded-xl">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="py-2.5 px-3">id</th>
                    <th className="py-2.5 px-3 text-amber-400">🔗 userId (Foreign Key)</th>
                    <th className="py-2.5 px-3">articulo</th>
                    <th className="py-2.5 px-3">precio ($)</th>
                    {activeQuery === "JOIN" && <th className="py-2.5 px-3 text-emerald-400 font-bold bg-emerald-950/20">👤 Comprador</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {orders.map((o) => {
                    const matchedUser = users.find((u) => u.id === o.userId);
                    const isMatched =
                      activeQuery === "ALL_USERS" ||
                      (activeQuery === "KIDS" && matchedUser && matchedUser.edad < 18) ||
                      activeQuery === "JOIN";

                    return (
                      <tr
                        key={o.id}
                        className={`transition-colors ${
                          isMatched ? "bg-slate-900/60 text-slate-100" : "opacity-35 text-slate-600"
                        }`}
                      >
                        <td className="py-2.5 px-3">#{o.id}</td>
                        <td className="py-2.5 px-3 font-bold text-amber-500">
                          {matchedUser ? `User #${o.userId}` : `Inexistente`}
                        </td>
                        <td className="py-2.5 px-3 font-sans text-slate-300">{o.articulo}</td>
                        <td className="py-2.5 px-3 font-bold">${o.precio} USD</td>
                        {activeQuery === "JOIN" && (
                          <td className="py-2.5 px-3 bg-emerald-950/20 text-emerald-300 font-sans font-semibold">
                            {matchedUser ? `${matchedUser.nombre} (${matchedUser.edad} años)` : "Invalido"}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="w-full bg-slate-900 border border-slate-805 rounded-xl p-3 text-center">
            <span className="text-slate-400 text-xs text-center font-sans">
              ✨ <strong>La magia de un JOIN:</strong> Cuando consultamos SQL con un JOIN, la base de datos enlaza la Llave Foránea <code>userId</code> de la derecha con la Llave Primaria <code>ID</code> de la lista superior instantáneamente sin duplicar nombres.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
