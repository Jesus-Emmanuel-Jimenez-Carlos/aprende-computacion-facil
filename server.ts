import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Route for custom tutor questions
app.post("/api/tutor", async (req, res) => {
  try {
    const { moduleName, audience, question } = req.body;
    
    // Fallback if key is missing or not provided
    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        reply: `### ¡Hola! Soy tu tutor **Teo** 👋
Parece que no tenemos configurada la clave **GEMINI_API_KEY** en los secretos del proyecto (Settings). No te preocupes, aquí tienes una respuesta educativa simulada para tu pregunta sobre **${moduleName}**:

🎯 **Respuesta Sencilla:**
${question ? `Tu pregunta fue: *"${question}"*.` : "La computación es el arte de hablarle a máquinas usando impulsos eléctricos para que automaticen tareas por nosotros."} En su esencia, todo en tecnología se divide en pequeñas piezas lógicas de **SÍ (1)** y **NO (0)**.

💡 **Ejemplo Cotidiano:**
Imagina que un transistor es como el apagador de luz en tu habitación. Si lo presionas, pasa corriente y la luz se enciende (1). Si lo apagas, se corta la corriente (0). Con millones de estos pequeños interruptores apagándose y encendiéndose, ¡la computadora puede calcular videojuegos enteros y enviar mensajes a la velocidad de la luz!

❓ **Mini-Pregunta de Prueba:**
¿Cuál es el valor binario que representa un interruptor de corriente "ENCENDIDO" o abierto para que pase energía?
*A) 0*
*B) 1* (Respuesta correcta: B)`
      });
    }

    const currentAi = ai || new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    let audiencePrompt = "";
    switch (audience) {
      case "child":
        audiencePrompt = "Eres un tutor amigable de primaria. Explica usando manzanas, analogías divertidas y palabras extremadamente sencillas, como si le hablaras a un niño de 8 años. Sé super alegre, usa exclamaciones amigables y emojis graciosos.";
        break;
      case "teen":
        audiencePrompt = "Eres un tutor con onda de secundaria/preparatoria. Explica usando lenguaje de memes tecnológicos sanos, analogías modernas, videojuegos (como Minecraft o Roblox) y ejemplos prácticos cotidianos. Sé dinámico y cercano.";
        break;
      case "adult":
        audiencePrompt = "Eres un tutor para un adulto sin rodeos técnicos ni fórmulas complejas. Explica de forma práctica, usando analogías del trabajo, finanzas personales, la cocina, un taller mecánico o el mantenimiento de un automóvil. Mantén un tono maduro, claro y empoderador.";
        break;
      case "expert":
        audiencePrompt = "Eres un tutor técnico avanzado pero pedagógico. Explica usando terminología precisa (ej. encapsulación, transistores de efecto de campo, lógica boolenana, latencia de red, hilos de ejecución) pero de una manera sintética y esclarecedora.";
        break;
      default:
        audiencePrompt = "Explica los fundamentos con analogías sencillas y claras para principiantes.";
    }

    const systemPrompt = `Eres un sabio y comprensivo tutor de tecnología llamado 'Teo'. Tu labor es enseñar los fundamentos del siguiente tema: "${moduleName}".
${audiencePrompt}

Responde a la duda o pregunta del usuario: "${question}".

Tu respuesta DEBE organizarse con los siguientes encabezados de Markdown claros:
### 💎 Explicación de Teo
(Explica el concepto respondiendo directamente el por qué o cómo funciona según el tono elegido)

### 💡 Analogía Fascinante
(Usa un ejemplo práctico del mundo físico: juguetes, tuberías de agua, bodegas de supermercado, autopistas, etc.)

### 🧠 ¿Qué aprendimos hoy?
Haz una pequeña y divertida pregunta de opción múltiple (con opciones A, B, C) sobre lo explicado. Menciona de forma disimulada cuál es la respuesta correcta al final entre paréntesis para que se puedan auto-evaluar. Todo en Markdown bien formado.`;

    const response = await currentAi.models.generateContent({
      model: "gemini-3.5-flash",
      contents: question,
      config: {
        systemInstruction: systemPrompt,
      },
    });

    res.json({ reply: response.text });
  } catch (err: any) {
    console.error("Gemini Error:", err);
    res.status(500).json({ error: "Ocurrió un error consultando a la IA: " + err.message });
  }
});

// Vite middleware development / static serving in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
