# 🚀 Aprende Computación Fácilmente

Una plataforma interactiva de última generación diseñada para enseñar los fundamentos de la informática y las ciencias de la computación. El proyecto utiliza un enfoque pedagógico adaptativo con múltiples audiencias y simuladores en tiempo real.

**🔗 Demo en vivo:** [https://Jesus-Emmanuel-Jimenez-Carlos.github.io/aprende-computacion-facil/](https://Jesus-Emmanuel-Jimenez-Carlos.github.io/aprende-computacion-facil/)

---

## 🎯 ¿Qué resuelve este proyecto?
Aprender ciencias de la computación puede ser intimidante debido a la jerga abstracta. Esta aplicación traduce conceptos complejos en simulaciones interactivas y explicaciones dinámicas personalizadas para:
*   🎒 **Niños (Primaria):** Analogías sencillas, gamificación y metáforas lúdicas.
*   🎮 **Jóvenes (Preparatoria):** Referencias a videojuegos (Minecraft, Roblox) y redes sociales.
*   💼 **Adultos Principiantes:** Enfoque práctico con ejemplos de la vida real (cocina, autos, finanzas).
*   🧠 **Estudiantes / Expertos:** Rigor técnico preciso utilizando terminología formal (encapsulación, lógica secuencial, etc.).

---

## 💎 Características Principales
1.  **Simuladores Interactivos de Hardware y Software:**
    *   ⚡ **Electrónica Digital:** Interacción directa con transistores y flujo de corriente binaria.
    *   ➕ **Compuertas Lógicas:** Combinación de compuertas (AND, OR, NOT, XOR) en circuitos lógicos.
    *   🧠 **Arquitectura CPU:** Ejecución visual de instrucciones (Fetch-Decode-Execute) en un procesador simplificado.
    *   🤖 **Algoritmia:** Ejecución paso a paso de diagramas y pseudo-código.
    *   🗄️ **Bases de Datos:** Visualización y consultas de datos estructurados relacionales frente a hojas de cálculo convencionales.
    *   🌐 **Redes e Internet:** Simulación de paquetes IP viajando a través de routers y DNS.
    *   ☁️ **Nube:** Escalabilidad horizontal dinámica de servidores ante picos de tráfico.
2.  **Tutor Inteligente de Inteligencia Artificial (Teo):**
    *   Integración con la API de **Gemini AI** a través de un servidor Express para responder preguntas del usuario de acuerdo a la audiencia seleccionada.
3.  **Diseño UI/UX de Nivel Premium:**
    *   Interfaz con modo oscuro, esquemas HSL armonizados para cada módulo, iconos interactivos y transiciones fluidas de micro-animaciones.

---

## 🛠️ Stack Tecnológico y Metodología
Este desarrollo fue concebido e implementado siguiendo las mejores prácticas del desarrollo moderno:
*   **React 19:** Aprovechando las últimas optimizaciones y el manejo de estados de la librería líder.
*   **TypeScript:** Código 100% tipado para garantizar robustez, mantenibilidad y autocompletado en IDEs.
*   **TailwindCSS v4:** Diseño responsivo y modular con una arquitectura de estilos limpia.
*   **Vite 6:** Bundler ultra rápido para un rendimiento óptimo de carga y desarrollo.
*   **Node.js / Express:** Backend robusto para el enrutamiento y proxy seguro de la API de IA.
*   **CI/CD con GitHub Actions:** Pipeline automatizado para compilar y desplegar la versión estática directamente en **GitHub Pages** con cada commit.

---

## 📂 Arquitectura del Proyecto
La estructura de directorios refleja una clara separación de conceptos para facilitar la escalabilidad:
```
├── .github/workflows/       # Configuración del pipeline de CI/CD (GitHub Pages)
├── src/
│   ├── components/          # Simuladores lógicos e interactivos independientes
│   ├── types.ts             # Definición de interfaces TypeScript de toda la app
│   ├── App.tsx              # Componente raíz y control de flujo de la UI
│   ├── index.css            # Estilos globales y tokens de Tailwind
│   └── main.tsx             # Punto de entrada de React
├── package.json             # Dependencias e instrucciones de scripting
├── vite.config.ts           # Configuración de empaquetado y alias de rutas
└── tsconfig.json            # Configuración del compilador de TypeScript
```

---

## 🚀 Instalación y Ejecución Local

**Requisitos previos:** Node.js (versión 18 o superior).

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/Jesus-Emmanuel-Jimenez-Carlos/aprende-computacion-facil.git
    cd aprende-computacion-facil
    ```
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Configurar variables de entorno:**
    Copia el archivo `.env.example` como `.env` y añade tu clave API de Gemini.
    ```bash
    cp .env.example .env
    ```
4.  **Iniciar el entorno de desarrollo:**
    ```bash
    npm run dev
    ```
    Abre tu navegador en `http://localhost:5173/aprende-computacion-facil/` para ver e interactuar con la app.

---

## 📈 ¿Buscas un Desarrollador Profesional para tu Próximo Proyecto?
Este proyecto demuestra mi competencia en la creación de aplicaciones web completas y robustas, desde la arquitectura de componentes interactivos hasta la automatización de flujos de integración y entrega continua (CI/CD).

### Lo que puedo aportar a tu equipo o proyecto:
*   **Escribir código limpio, mantenible y robusto** usando arquitecturas sólidas.
*   **Integración fluida de modelos de Inteligencia Artificial (AI)** en interfaces intuitivas.
*   **Optimización del rendimiento web (Web Vitals)** y compatibilidad responsive en cualquier pantalla.
*   **Despliegues automatizados (DevOps / CI-CD)** reduciendo el tiempo de puesta en producción y asegurando la estabilidad.

Si deseas que colaboremos en el desarrollo de una aplicación web, herramientas de software a medida, o soluciones tecnológicas inteligentes:
✉️ **¡Ponte en contacto conmigo!** Estoy disponible para consultoría, desarrollo de software y puestos profesionales.

---
*Desarrollado con pasión y buenas prácticas por **Jesús Emmanuel Jiménez Carlos**.*