import { ArrowRight, User, Rocket, Building2, Bot } from 'lucide-react';
import { motion } from 'motion/react';

export function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex items-center justify-between px-6 py-8 w-full max-w-[1200px] mx-auto relative z-50"
    >
      <div className="font-display text-2xl font-black tracking-tight cursor-default flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#3de7ef] to-blue-600 flex items-center justify-center">
          <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]"></div>
        </div>
        Agentia
      </div>

      <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wider uppercase text-gray-400">
        <a href="#agentes" className="hover:text-white transition-colors">Agentes</a>
        <a href="#como-funciona" className="hover:text-white transition-colors">Cómo Funciona</a>
        <a href="#precios" className="hover:text-white transition-colors">Precios</a>
        <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
      </div>

      <div className="flex items-center gap-6 text-sm font-semibold">
        <a href="#" className="text-gray-300 hover:text-white transition-colors tracking-wide hidden sm:block">
          Login
        </a>
        <a href="https://web.telegram.org/k/#@Marcosasesor_bot" target="_blank" rel="noopener noreferrer" className="relative overflow-hidden group bg-[#bdf6ff] text-[#0a1114] px-6 py-2 rounded shadow-[0_0_15px_rgba(189,246,255,0.4)] hover:shadow-[0_0_25px_rgba(189,246,255,0.6)] transition-all font-bold text-xs tracking-wider uppercase inline-block">
          <span className="relative z-10">Empezar Ahora</span>
          <div className="absolute inset-0 w-full h-full bg-white/30 -translate-x-full group-hover:translate-x-full transition-transform duration-500 blur-sm"></div>
        </a>
      </div>
    </motion.nav>
  );
}

export function Hero() {
  return (
    <section className="relative px-6 pt-16 pb-32 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Background ambient light */}
      <div className="absolute inset-0 bg-grid-white [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none opacity-20" />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#3de7ef]/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Left Content */}
      <div className="flex flex-col items-start z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#3de7ef]/30 bg-[#3de7ef]/10 text-[#3de7ef] text-xs font-bold mb-6 tracking-wide backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-500"></span>
            </span>
            NUEVA ERA DIGITAL
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-5xl md:text-6xl lg:text-[72px] font-bold tracking-tight leading-[1.05] mb-6"
        >
          Contrata tu primer <span className="relative inline-block"><span className="absolute -inset-1 blur-lg bg-[#3de7ef]/30 rounded-xl"></span><span className="relative text-transparent bg-clip-text bg-gradient-to-r from-[#3de7ef] to-blue-500">agente</span></span> IA
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-lg font-medium"
        >
          No vendemos bots ni herramientas. Vendemos trabajadores digitales hechos a medida que se integran en tu día a día a través de Telegram.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a href="https://web.telegram.org/k/#@Marcosasesor_bot" target="_blank" rel="noopener noreferrer" className="relative bg-gradient-to-r from-[#bdf6ff] to-[#3de7ef] text-[#0a1114] px-8 py-4 rounded-full inline-flex items-center gap-3 font-bold hover:scale-105 transition-all group shadow-[0_0_30px_rgba(189,246,255,0.4)] hover:shadow-[0_0_50px_rgba(189,246,255,0.6)] w-fit">
            <span className="absolute inset-0 rounded-full border border-white/40 blur-[2px]"></span>
            <span className="relative z-10 flex items-center gap-3 text-lg">
              Crear mi agente IA gratis 7 días
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 outline-none transition-transform" />
            </span>
          </a>
        </motion.div>
      </div>

      {/* Hero Right Mockup - Holographic Character & Telegram style */}
      <div className="relative flex justify-center lg:justify-end mt-10 lg:mt-0 h-[500px]">
        {/* Placeholder for the AI Character Image */}
        <motion.div 
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute z-0 w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#3de7ef]/20 to-blue-600/20 blur-3xl absolute inset-0 animate-pulse"></div>
          {/* Aquí iría la imagen PNG del personaje sin fondo */}
          <div className="absolute inset-0 flex items-center justify-center flex-col opacity-80 border-2 border-dashed border-[#3de7ef]/30 rounded-[3rem] backdrop-blur-sm bg-white/5">
             <Bot className="w-24 h-24 text-[#3de7ef] mb-4 opacity-70" />
             <p className="text-xs text-[#3de7ef] font-mono">[ Espacio para tu Personaje IA ]</p>
          </div>
        </motion.div>

        {/* Telegram Chat Container Floating */}
        <motion.div 
          initial={{ opacity: 0, x: 50, rotateY: -15 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          style={{ perspective: 1000 }}
          className="relative z-10 w-full max-w-[340px] h-[420px] bg-[#1c242d]/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col mt-auto lg:mr-8"
        >
          {/* Telegram-like Header */}
          <div className="w-full bg-[#232e3c]/90 backdrop-blur-md flex items-center px-4 py-3 border-b border-white/5 gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3de7ef] to-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(61,231,239,0.5)] text-[#0a1114]">
                 <Bot className="w-6 h-6" />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#232e3c] rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <div className="text-sm font-bold text-white tracking-wide">Asistente Central</div>
              <div className="text-[11px] text-[#3de7ef] font-medium tracking-wider uppercase">Analizando Datos...</div>
            </div>
          </div>
          
          {/* Fake Messages */}
          <div className="flex-1 p-5 flex flex-col gap-4 overflow-hidden relative">
             <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none"></div>

            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="w-[85%] self-end bg-[#2b5278] p-3.5 rounded-2xl rounded-tr-sm text-[12px] text-white shadow-md relative z-10"
            >
              Extrae los 3 puntos clave del informe trimestral.
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, transformOrigin: 'bottom left' }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 0.8] }}
              transition={{ duration: 2, delay: 1.5, ease: "easeInOut" }}
              className="w-12 self-start bg-[#182533] p-3 rounded-2xl rounded-tl-sm shadow-xl border border-[#3de7ef]/20 relative z-10 flex items-center justify-center gap-1"
            >
              <div className="w-1.5 h-1.5 bg-[#3de7ef] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-1.5 h-1.5 bg-[#3de7ef] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-[#3de7ef] rounded-full animate-bounce"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 3.5 }}
              className="w-[90%] self-start bg-[#182533] p-4 rounded-2xl rounded-tl-sm text-[12px] text-gray-200 shadow-xl border border-[#3de7ef]/20 relative z-10"
            >
              <div className="font-bold text-[#3de7ef] mb-2 flex items-center gap-2">
                <Bot className="w-3 h-3" /> Asistente Central
              </div>
              Procesado. Aquí están los puntos clave:<br/><br/>
              <span className="text-[#bdf6ff]">1.</span> Crecimiento del 15% en B2B.<br/>
              <span className="text-[#bdf6ff]">2.</span> Reducción del CAC en un 8%.<br/>
              <span className="text-[#bdf6ff]">3.</span> Retención de clientes al 94%.
              <span className="inline-block w-1 h-3.5 bg-fuchsia-500 ml-1 mb-[-2px] animate-blink shadow-[0_0_8px_#d946ef]"></span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Features() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="px-6 py-24 w-full border-t border-white/5 bg-[#0e1012] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-[#3de7ef]/40 to-transparent"></div>
      
      <div className="max-w-[1200px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
            No necesitas otra herramienta.<br />
            Necesitas un <span className="relative inline-block"><span className="absolute -inset-1 blur-lg bg-[#3de7ef]/30 rounded-xl"></span><span className="relative text-transparent bg-clip-text bg-gradient-to-r from-[#3de7ef] to-blue-500">agente.</span></span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Un trabajador digital hecho a medida que entiende tu negocio, tus procesos y ejecuta sin fricciones. No instalas nada, vive en tu Telegram.
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {/* Main Large Card */}
          <motion.div variants={item} className="md:col-span-2 md:row-span-2 group p-8 md:p-10 rounded-3xl border border-[#3de7ef]/30 bg-gradient-to-br from-[#17191d] to-[#121316] relative flex flex-col overflow-hidden shadow-[0_0_40px_rgba(61,231,239,0.08)] hover:shadow-[0_0_60px_rgba(61,231,239,0.15)] transition-all duration-500">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#3de7ef]/10 blur-[80px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="w-16 h-16 rounded-2xl bg-[#3de7ef]/10 flex items-center justify-center mb-8 border border-[#3de7ef]/30 relative z-10 shadow-inner">
              <Rocket className="w-8 h-8 text-[#3de7ef]" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4 tracking-tight relative z-10">Agente Emprendedor</h3>
            <p className="text-gray-400 text-lg leading-relaxed relative z-10 max-w-sm">
               El motor de tu negocio. Delega la clasificación de leads, automatización de marketing, ventas y atención al cliente 24/7 en un sistema que no duerme.
            </p>
            
            <div className="mt-auto pt-10 relative z-10 flex gap-3">
               <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-300">Ventas</span>
               <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-300">Leads</span>
            </div>
          </motion.div>

          <motion.div variants={item} className="md:col-span-2 group p-8 rounded-3xl border border-white/5 bg-[#141518] flex flex-col hover:border-[#3de7ef]/30 hover:bg-[#181a20] transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#3de7ef]/50 to-transparent group-hover:opacity-100 opacity-0 transition-opacity"></div>
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-[#3de7ef]/10 group-hover:border-[#3de7ef]/30 transition-colors">
              <User className="w-6 h-6 text-[#b4faff]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Agente Personal</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Tu asistente diario. Gestiona, prioriza y filtra tu información. Recibe resúmenes de correos y organiza tu calendario personal automáticamente.
            </p>
          </motion.div>

          <motion.div variants={item} className="md:col-span-2 group p-8 rounded-3xl border border-white/5 bg-[#141518] flex flex-col hover:border-[#3de7ef]/30 hover:bg-[#181a20] transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#3de7ef]/50 to-transparent group-hover:opacity-100 opacity-0 transition-opacity"></div>
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-[#3de7ef]/10 group-hover:border-[#3de7ef]/30 transition-colors">
              <Building2 className="w-6 h-6 text-gray-300 group-hover:text-[#3de7ef] transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Agente Empresa</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Orquestación a gran escala. Despliega múltiples agentes coordinados para automatizar departamentos completos como RRHH o Servicio Técnico avanzado.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
