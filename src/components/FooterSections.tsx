import { ArrowRight, Check, ChevronDown, Gift, Activity, Wrench, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function Pricing() {
  return (
    <section id="precios" className="px-6 py-24 w-full border-t border-white/5 bg-[#0e1012] relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-[1200px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white leading-tight">
            Planes y precios
          </h2>
          <p className="text-gray-400 text-lg font-medium max-w-2xl mx-auto mb-8">
            Elige el agente IA que mejor encaja contigo, con tu negocio o con tu equipo. <br className="hidden md:block"/> Todos los planes incluyen onboarding inicial, configuración personalizada, entrega en Telegram y 7 días de prueba gratis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {/* Básico Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2rem] bg-[#141518]/60 backdrop-blur-xl border border-white/10 flex flex-col hover:border-white/20 hover:bg-[#16181d]/80 transition-all duration-300 relative group overflow-hidden shadow-xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full pointer-events-none" />
            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Básico</h3>
            <p className="text-gray-400 text-sm mb-6 min-h-[60px] relative z-10">Para personas que quieren organizar su día, sus tareas, sus ideas y sus prioridades con un agente IA personal.</p>
            <div className="text-5xl font-black text-white mb-8 relative z-10 flex items-baseline gap-1">
              149 <span className="text-3xl">€</span><span className="text-lg text-gray-500 font-medium tracking-wide">/mes</span>
            </div>
            
            <div className="mb-8 flex-1 relative z-10">
              <h4 className="text-xs font-bold text-white/60 mb-4 uppercase tracking-widest">Incluye:</h4>
              <ul className="flex flex-col gap-4">
                {[
                  "1 agente IA personalizado en Telegram.",
                  "Onboarding inicial incluido.",
                  "Configuración personalizada básica.",
                  "Organización de tareas e ideas.",
                  "Planificación semanal.",
                  "Ayuda para ordenar prioridades.",
                  "Estilo de comunicación adaptado a ti.",
                  "Uso razonable incluido.",
                  "7 días de prueba gratis."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                    <div className="mt-1 w-4 h-4 rounded-full bg-[#3de7ef]/10 flex items-center justify-center shrink-0 border border-[#3de7ef]/30">
                      <Check className="w-2.5 h-2.5 text-[#3de7ef]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] relative overflow-hidden group-hover:bg-white/[0.05] transition-colors">
                <h4 className="text-xs font-bold text-[#3de7ef] mb-2 uppercase tracking-widest flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#3de7ef]"></div>
                   Ideal para
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">Personas ocupadas, profesionales independientes o usuarios que quieren empezar con un agente IA sencillo para organizar mejor su vida y su trabajo.</p>
              </div>
            </div>

            <a href="https://web.telegram.org/k/#@Marcosasesor_bot" target="_blank" rel="noopener noreferrer" className="block text-center w-full py-4 rounded-xl border border-white/10 bg-white/5 text-white font-bold hover:bg-white/10 hover:border-white/20 transition-all font-display tracking-wide relative z-10">
              Probar Básico gratis
            </a>
          </motion.div>

          {/* Emprendedor Plan - Highlighted */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-[2rem] bg-gradient-to-b from-[#181b21] to-[#121316] border border-[#3de7ef]/40 flex flex-col relative shadow-[0_0_50px_rgba(61,231,239,0.1)] transform lg:-translate-y-4 hover:shadow-[0_0_60px_rgba(61,231,239,0.2)] hover:border-[#3de7ef]/60 transition-all duration-300 z-10 group"
          >
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-gradient-to-b from-[#3de7ef]/10 to-transparent" />
            </div>
            <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-gradient-to-r from-[#3de7ef] to-fuchsia-500 text-[#0a1114] text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(61,231,239,0.6)] z-20">
              Más Popular
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Emprendedor</h3>
            <p className="text-gray-400 text-sm mb-6 min-h-[60px] relative z-10">Para autónomos, creadores, consultores, negocios rurales, comercios y pequeños equipos.</p>
            <div className="text-5xl font-black text-white mb-8 relative z-10 flex items-baseline gap-1">
              249 <span className="text-3xl">€</span><span className="text-lg text-gray-500 font-medium tracking-wide">/mes</span>
            </div>
            
            <div className="mb-8 flex-1 relative z-10">
              <h4 className="text-xs font-bold text-white/60 mb-4 uppercase tracking-widest">Incluye:</h4>
              <ul className="flex flex-col gap-4">
                {[
                  "1 agente IA opcional en Telegram.",
                  "Onboarding avanzado incluido.",
                  "Configuración personalizada.",
                  "Rol definido: PM, secretario...",
                  "Ayuda general con tareas.",
                  "Ajuste inicial post prueba.",
                  "Soporte prioritario.",
                  "Estilo de comunicación propio.",
                  "Uso razonable incluido.",
                  "7 días de prueba gratis."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed font-medium">
                    <div className="mt-1 w-4 h-4 rounded-full bg-gradient-to-tr from-[#3de7ef] to-blue-500 flex items-center justify-center shrink-0 shadow-[0_0_8px_rgba(61,231,239,0.4)]">
                      <Check className="w-2.5 h-2.5 text-[#0a1114]" strokeWidth={3} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-5 rounded-2xl bg-[#3de7ef]/[0.05] border border-[#3de7ef]/[0.15] relative overflow-hidden group-hover:bg-[#3de7ef]/[0.08] transition-colors">
                <h4 className="text-xs font-bold text-[#3de7ef] mb-2 uppercase tracking-widest flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#3de7ef] shadow-[0_0_8px_#3de7ef]"></div>
                   Ideal para
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">Emprendedores, creadores de contenido, panaderías, restaurantes, casas rurales, tiendas locales, consultores y pequeños negocios.</p>
              </div>
            </div>

            <a href="https://web.telegram.org/k/#@Marcosasesor_bot" target="_blank" rel="noopener noreferrer" className="block relative w-full py-4 rounded-xl bg-gradient-to-r from-[#bdf6ff] to-[#3de7ef] text-[#0a1114] font-bold hover:scale-[1.02] transition-all overflow-hidden group/btn shadow-[0_0_20px_rgba(61,231,239,0.3)] hover:shadow-[0_0_30px_rgba(61,231,239,0.5)] font-display tracking-wide z-10">
              <span className="relative z-10 flex items-center justify-center gap-2">Probar Emprendedor gratis</span>
              <div className="absolute inset-0 w-full h-full bg-white/30 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-500 ease-out skew-x-[30deg]"></div>
            </a>
          </motion.div>

          {/* Empresa Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-8 rounded-[2rem] bg-[#141518]/60 backdrop-blur-xl border border-white/10 flex flex-col hover:border-white/20 hover:bg-[#16181d]/80 transition-all duration-300 relative group overflow-hidden shadow-xl"
          >
            <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />
            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Empresa</h3>
            <p className="text-gray-400 text-sm mb-6 min-h-[60px] relative z-10">Para empresas, equipos y departamentos que necesitan coordinar personas y procesos.</p>
            <div className="text-5xl font-black text-white mb-8 relative z-10 flex items-baseline gap-1">
              <span className="text-3xl text-gray-400 font-medium mr-1">Desde </span>599 <span className="text-3xl">€</span><span className="text-lg text-gray-500 font-medium tracking-wide">/mes</span>
            </div>
            
            <div className="mb-8 flex-1 relative z-10">
              <h4 className="text-xs font-bold text-white/60 mb-4 uppercase tracking-widest">Incluye:</h4>
              <ul className="flex flex-col gap-4">
                {[
                  "Varios agentes IA según necesidad.",
                  "Agentes por rol, equipo corporativo.",
                  "Onboarding avanzado presencial.",
                  "Project management IA integrado.",
                  "Apoyo para RRHH y reclutamiento.",
                  "Agente de onboarding corporativo.",
                  "Coordinación de áreas estratégicas.",
                  "Integraciones técnicas a medida.",
                  "Soporte especializado 24/7."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                    <div className="mt-1 w-4 h-4 rounded-full bg-[#3de7ef]/10 flex items-center justify-center shrink-0 border border-[#3de7ef]/30">
                      <Check className="w-2.5 h-2.5 text-[#3de7ef]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] relative overflow-hidden group-hover:bg-white/[0.05] transition-colors">
                <h4 className="text-xs font-bold text-[#3de7ef] mb-2 uppercase tracking-widest flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#3de7ef]"></div>
                   Ideal para
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">Empresas, equipos comerciales, RRHH, operaciones, dirección, formación, atención interna y corporativa.</p>
              </div>
              
              <div className="mt-4 p-4 rounded-xl bg-blue-500/[0.05] border border-blue-500/20">
                <p className="text-xs text-blue-200/70 leading-relaxed">
                  <strong className="text-blue-400 font-semibold uppercase tracking-wider text-[10px] block mb-1">Nota de precios:</strong>El precio dependerá del volumen de agentes, uso y nivel de personalización de software.
                </p>
              </div>
            </div>

            <a href="https://web.telegram.org/k/#@Marcosasesor_bot" target="_blank" rel="noopener noreferrer" className="block text-center w-full py-4 rounded-xl border border-white/10 bg-white/5 text-white font-bold hover:bg-white/10 hover:border-white/20 transition-all font-display tracking-wide relative z-10">
              Solicitar diagnóstico
            </a>
          </motion.div>
        </div>

        {/* Condiciones Importantes */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-20 max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl font-bold text-white mb-4">
              Condiciones <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-100">Importantes</span>
            </h3>
            <p className="text-gray-400 font-medium">Todo lo que necesitas saber antes de empezar, con total transparencia.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-[1.5rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors flex gap-5 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3de7ef]/10 to-blue-500/10 flex items-center justify-center shrink-0 border border-[#3de7ef]/20 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(61,231,239,0.05)]">
                 <Gift className="w-6 h-6 text-[#3de7ef]" />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold mb-1 tracking-wide">Prueba & Onboarding</h4>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">Todos los planes incluyen una prueba gratuita de 7 días. Durante la fase inicial, la configuración personalizada está totalmente incluida para los primeros usuarios.</p>
              </div>
            </div>

            <div className="p-6 rounded-[1.5rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors flex gap-5 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-500/10 to-purple-500/10 flex items-center justify-center shrink-0 border border-fuchsia-500/20 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(217,70,239,0.05)]">
                 <Activity className="w-6 h-6 text-fuchsia-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold mb-1 tracking-wide">Uso Razonable e Intensivo</h4>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">Los precios incluyen uso razonable del agente. Si requieres un alto volumen de mensajes o integraciones especiales, adaptaremos el precio a tu consumo real de forma transparente.</p>
              </div>
            </div>

            <div className="p-6 rounded-[1.5rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors flex gap-5 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 flex items-center justify-center shrink-0 border border-blue-500/20 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(59,130,246,0.05)]">
                 <Wrench className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold mb-1 tracking-wide">Cero Instalación</h4>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">El servicio no requiere instalación técnica por tu parte. Nosotros gestionamos el backend y te entregamos tu agente de Inteligencia Artificial funcionando nativamente en Telegram.</p>
              </div>
            </div>

            <div className="p-6 rounded-[1.5rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors flex gap-5 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(16,185,129,0.05)]">
                 <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold mb-1 tracking-wide">Validación Garantizada</h4>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">La prueba gratuita de 7 días te permite validar que el comportamiento del agente encaja exactamente con tus necesidades de negocio antes de activar cualquier suscripción.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function FAQ() {
  const faqs = [
    {
      q: "¿Qué es exactamente un agente IA?",
      a: "No es un chatbot que da respuestas predefinidas. Es un trabajador digital autónomo con contexto sobre tu negocio, capaz de tomar decisiones simples, acceder a herramientas y ejecutar flujos de trabajo completos según las indicaciones que le des."
    },
    {
      q: "¿Necesito saber programar o configurar bases de datos?",
      a: "No. Cero tecnicismos. Tú solo nos cuentas qué necesitas a través de una charla con nuestro equipo (o nuestro Agente Onboarding), y nosotros diseñamos, ensamblamos y conectamos el agente por ti. Te lo entregamos listo en tu Telegram."
    },
    {
      q: "¿Cómo me comunico con mi agente?",
      a: "Totalmente a través de Telegram (o WhatsApp en planes Business). Le escribes mensajes de texto o de voz, igual que harías con un empleado de carne y hueso, y él responde, aclara dudas y envía confirmaciones de tareas realizadas."
    },
    {
      q: "¿El periodo de prueba de 7 días tiene algún compromiso?",
      a: "Ninguno. Diseñamos a tu agente y lo pruebas una semana completa en tu flujo de trabajo real. Si sientes que no te ahorra tiempo o dinero, cancelas sin coste."
    }
  ];

  return (
    <section id="faq" className="px-6 py-24 w-full bg-[#111418]">
      <div className="max-w-3xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-4xl font-bold tracking-tight mb-12 text-white text-center"
        >
          Preguntas Frecuentes
        </motion.h2>
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <motion.details 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="group bg-[#161a1f] border border-white/5 rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:bg-[#1a1f26] transition-colors">
                {faq.q}
                <span className="ml-4 transition-transform group-open:-rotate-180 text-gray-400">
                  <ChevronDown className="w-5 h-5" />
                </span>
              </summary>
              <div className="px-6 pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4 bg-[#14171c]">
                {faq.a}
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="px-6 py-32 w-full bg-[#111418] relative overflow-hidden">
      {/* Background visual flair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#3de7ef]/10 to-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-[800px] mx-auto text-center relative z-10"
      >
        <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.05]">
          Deja de gestionar.<br />
          <span className="relative inline-block"><span className="absolute -inset-2 blur-xl bg-[#3de7ef]/20 rounded-xl"></span><span className="relative text-transparent bg-clip-text bg-gradient-to-r from-[#3de7ef] to-blue-500">
            Empieza a delegar.
          </span></span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 mb-12 font-medium max-w-2xl mx-auto">
          Contrata tu primer agente IA hoy mismo y recupera el control de tu tiempo.
        </p>
        <a href="https://web.telegram.org/k/#@Marcosasesor_bot" target="_blank" rel="noopener noreferrer" className="relative bg-gradient-to-r from-[#bdf6ff] to-[#3de7ef] text-[#0a1114] px-10 py-5 rounded-full inline-flex items-center gap-3 font-extrabold hover:scale-105 transition-all text-xl shadow-[0_0_40px_rgba(189,246,255,0.4)] group">
          <span className="absolute inset-0 rounded-full border border-white/50 blur-[1px]"></span>
          <span className="relative z-10 flex items-center gap-3">
            Crear mi agente ahora
            <ArrowRight className="w-7 h-7 group-hover:translate-x-1 outline-none transition-transform" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-6 py-12 border-t border-white/5 bg-[#0e1012] text-sm text-gray-500 font-medium w-full relative z-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2 flex flex-col justify-center">
          <div className="font-display text-xl font-bold text-white mb-3 tracking-tight flex items-center gap-2">
             <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#3de7ef] to-blue-600"></div>
             Agentia
          </div>
          <p className="leading-relaxed">
            © 2024 Agentia.<br />Orchestrating Intelligence.
          </p>
        </div>
        <div className="flex flex-col gap-3 justify-center">
          <a href="#" className="hover:text-[#3de7ef] transition-colors">Privacidad</a>
          <a href="#" className="hover:text-[#3de7ef] transition-colors">Términos</a>
        </div>
        <div className="flex flex-col gap-3 justify-center">
          <a href="#" className="hover:text-[#3de7ef] transition-colors">Casos de Uso</a>
          <a href="#" className="hover:text-[#3de7ef] transition-colors">Contacto</a>
        </div>
        <div className="flex flex-col gap-3 justify-center">
          <a href="#" className="hover:text-[#3de7ef] transition-colors">Twitter</a>
          <a href="#" className="hover:text-[#3de7ef] transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
