import { Calendar, LayoutDashboard, TrendingUp, PenTool, Users, Network, User as UserIcon, Wrench, MessageCircle, Settings, Send, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function Catalog() {
  const agents = [
    { icon: <Calendar />, title: 'Secretaria IA', desc: 'Gestiona agenda, reserva citas y responde correos rutinarios.', color: 'from-[#3de7ef] to-blue-500', borderHover: 'hover:border-[#3de7ef]/50', shadowColor: '#3de7ef' },
    { icon: <LayoutDashboard />, title: 'Project Manager IA', desc: 'Coordina tareas, hace seguimiento y organiza tableros.', color: 'from-fuchsia-500 to-purple-600', borderHover: 'hover:border-fuchsia-500/50', shadowColor: '#d946ef' },
    { icon: <TrendingUp />, title: 'Asistente Comercial', desc: 'Califica leads, hace follow-ups y registra en tu CRM.', color: 'from-amber-400 to-orange-500', borderHover: 'hover:border-orange-500/50', shadowColor: '#f97316' },
    { icon: <PenTool />, title: 'Gestor de Contenidos', desc: 'Redacta post, ideas de blog y programa en redes.', color: 'from-emerald-400 to-teal-500', borderHover: 'hover:border-teal-500/50', shadowColor: '#14b8a6' },
    { icon: <Users />, title: 'Recursos Humanos IA', desc: 'Filtra CVs, coordina entrevistas y responde dudas del equipo.', color: 'from-pink-400 to-rose-500', borderHover: 'hover:border-rose-500/50', shadowColor: '#f43f5e' },
    { icon: <Network />, title: 'Coordinador de Equipo', desc: 'Sincroniza comunicación, pide reportes y resume hilos largos.', color: 'from-indigo-400 to-blue-600', borderHover: 'hover:border-blue-500/50', shadowColor: '#3b82f6' },
    { icon: <UserIcon />, title: 'Agente Personal', desc: 'Tu mano derecha para recordatorios, compras y organización vital.', color: 'from-violet-400 to-fuchsia-500', borderHover: 'hover:border-violet-500/50', shadowColor: '#8b5cf6' },
    { icon: <Wrench />, title: 'Agente a Medida', desc: 'Entrenado exclusivamente con tus datos para tu caso de uso único.', color: 'from-yellow-400 to-amber-600', borderHover: 'hover:border-yellow-500/50', shadowColor: '#eab308' },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="agentes" className="px-6 py-24 w-full bg-[#111418] relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-[1200px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-bold mb-4 tracking-wide uppercase">
            <Sparkles className="w-3 h-3 text-fuchsia-400" />
            Catálogo de Perfiles
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white leading-tight">
            Tu equipo digital a un chat de distancia.
          </h2>
          <p className="text-gray-400 text-lg font-medium max-w-2xl">
            Despliega instantáneamente un trabajador experto para el rol que necesites cubrir. 
          </p>
        </motion.div>
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {agents.map((agent, i) => (
            <motion.div variants={item} key={i} className={`p-6 rounded-2xl bg-[#161a1f]/80 backdrop-blur-sm border border-white/5 ${agent.borderHover} hover:bg-[#1a1f26] transition-all duration-300 group cursor-default relative overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center text-white mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 relative z-10`} style={{ boxShadow: `0 4px 20px -2px ${agent.shadowColor}` }}>
                <div className="w-6 h-6">{agent.icon}</div>
              </div>
              <h4 className="text-lg font-bold text-white mb-2 relative z-10 transition-colors">{agent.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed relative z-10 group-hover:text-gray-300 transition-colors">{agent.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from 'react';

export function TargetAudience() {
  const businesses = [
    "Panaderías", "Casas Rurales", "Restaurantes", "Tiendas e-commerce", 
    "Consultores", "Artesanos", "Proyectos Rurales", "Empresas Familiares",
    "Agencias de Marketing", "Despachos de abogados", "Clínicas dentales", "Gimnasios"
  ];

  const useCases = [
    { id: 0, icon: "🏠", title: "Casa Rural", desc: "Mi agente gestiona las dudas de los huéspedes 24/7 vía Telegram, les envía guías locales generadas a medida y me avisa si hay solicitudes urgentes de mantenimiento.", metrics: "+40% reservas directas" },
    { id: 1, icon: "📝", title: "Consultor", desc: "Mi Agente Comercial pre-cualifica a los leads que llegan por la web, programa la llamada en mi calendario y me arma un resumen de su perfil antes de la reunión.", metrics: "-10h semanales" },
    { id: 2, icon: "🛍️", title: "E-commerce", desc: "Se encarga del soporte post-venta, rastrea envíos enviando el link al cliente por WhatsApp y gestiona devoluciones basándose en mis políticas de tienda.", metrics: "Soporte 24/7" },
    { id: 3, icon: "🩺", title: "Clínica Dental", desc: "Agenda citas, envía recordatorios automatizados por WhatsApp para reducir cancelaciones y responde preguntas frecuentes sobre tratamientos y horarios.", metrics: "-30% no-shows" }
  ];

  const [activeCase, setActiveCase] = useState(0);

  return (
    <section className="px-6 py-24 w-full border-t border-white/5 bg-[#0e1012] overflow-hidden relative">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#3de7ef]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white leading-tight">
            IA diseñada para negocios reales.
          </h2>
          <p className="text-gray-400 text-lg font-medium max-w-2xl mx-auto">
            La tecnología avanzada no debería estar reservada solo para startups tecnológicas. 
            Llevamos el poder de la IA a la economía real.
          </p>
        </motion.div>

        {/* Marquee */}
        <div className="flex overflow-hidden relative w-full mb-20 max-w-5xl mx-auto [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex gap-4 animate-marquee whitespace-nowrap min-w-max">
            {[...businesses, ...businesses].map((biz, i) => (
              <div 
                key={i} 
                className="px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-gray-300 font-medium text-sm transition-all cursor-default hover:bg-white/10"
              >
                {biz}
              </div>
            ))}
          </div>
        </div>

        {/* Use Cases Interactive Tabs */}
        <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto">
          {/* Tabs Menu */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 lg:w-1/3">
            {useCases.map((uc) => (
              <button
                key={uc.id}
                onClick={() => setActiveCase(uc.id)}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl text-left transition-all flex-shrink-0 lg:flex-shrink ${activeCase === uc.id ? 'bg-[#161a1f] border border-[#3de7ef]/30 shadow-[0_0_20px_rgba(61,231,239,0.05)]' : 'bg-transparent border border-transparent hover:bg-white/5'}`}
              >
                <div className={`text-2xl transition-transform ${activeCase === uc.id ? 'scale-110' : 'grayscale opacity-50'}`}>{uc.icon}</div>
                <div>
                  <div className={`font-bold transition-colors ${activeCase === uc.id ? 'text-white' : 'text-gray-400'}`}>{uc.title}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Active Case Display */}
          <div className="lg:w-2/3">
            <motion.div 
              key={activeCase}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="group h-full p-8 md:p-10 rounded-3xl bg-[#161a1f]/80 backdrop-blur-md border border-[#3de7ef]/20 transition-colors relative shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#3de7ef]/10 to-transparent blur-3xl pointer-events-none"></div>
              
              <div className="flex items-center justify-between mb-8">
                <div className="text-5xl bg-white/5 w-20 h-20 flex items-center justify-center rounded-2xl border border-white/10 relative z-10 shadow-inner">
                  {useCases[activeCase].icon}
                </div>
                <div className="px-4 py-2 rounded-full border border-[#3de7ef]/30 bg-[#3de7ef]/10 text-[#3de7ef] font-bold text-sm">
                  {useCases[activeCase].metrics}
                </div>
              </div>

              <h4 className="text-2xl font-bold text-white mb-4 relative z-10 flex items-center gap-3">
                Caso: {useCases[activeCase].title}
                <div className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_10px_#d946ef] animate-pulse"></div>
              </h4>
              
              <p className="text-gray-400 text-lg leading-relaxed relative z-10 italic border-l-2 border-[#3de7ef]/50 pl-6 my-6">
                "{useCases[activeCase].desc}"
              </p>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="como-funciona" className="px-6 py-24 w-full bg-[#111418] relative">
      <div className="max-w-[1200px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white leading-tight">
            Cómo funciona
          </h2>
          <p className="text-gray-400 text-lg font-medium max-w-xl mx-auto">
            Olvídate de interfaces complejas y configuraciones largas. Nosotros hacemos el trabajo pesado.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative max-w-5xl mx-auto">
          {/* Animated Connecting Line */}
          <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[2px] bg-white/5 z-0 overflow-hidden">
             <motion.div 
               initial={{ x: "-100%" }}
               whileInView={{ x: "100%" }}
               transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
               className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#3de7ef] to-transparent"
             />
          </div>

          {/* Step 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center relative z-10 flex-1 group"
          >
            <div className="w-20 h-20 rounded-2xl bg-[#161a1f] border border-white/10 flex items-center justify-center mb-6 shadow-xl group-hover:-translate-y-2 group-hover:border-[#3de7ef]/30 transition-all duration-300 relative">
              <div className="absolute inset-0 bg-[#3de7ef]/5 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <MessageCircle className="w-8 h-8 text-[#3de7ef] relative z-10" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">1. Onboarding</h4>
            <p className="text-gray-400 text-[15px] leading-relaxed max-w-[280px]">
              Habla con nuestro Agente Arquitecto. Cuéntanos qué necesitas delegar y cómo es tu negocio.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center text-center relative z-10 flex-1 group"
          >
            <div className="w-20 h-20 rounded-2xl bg-[#161a1f] border border-white/10 flex items-center justify-center mb-6 shadow-xl group-hover:-translate-y-2 group-hover:border-blue-500/30 transition-all duration-300 relative">
              <div className="absolute inset-0 bg-blue-500/5 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Settings className="w-8 h-8 text-blue-400 relative z-10 group-hover:rotate-180 transition-transform duration-700" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">2. Diseño a medida</h4>
            <p className="text-gray-400 text-[15px] leading-relaxed max-w-[280px]">
              Nuestro equipo configura la personalidad, accesos y conocimientos específicos de tu nuevo trabajador digital.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center text-center relative z-10 flex-1 group"
          >
            <div className="w-20 h-20 rounded-2xl bg-[#3de7ef]/10 border border-[#3de7ef]/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(61,231,239,0.15)] group-hover:-translate-y-2 group-hover:shadow-[0_0_40px_rgba(61,231,239,0.3)] transition-all duration-300 relative">
              <Send className="w-8 h-8 text-[#3de7ef] ml-1 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">3. Listo en Telegram</h4>
            <p className="text-gray-400 text-[15px] leading-relaxed max-w-[280px]">
              Te entregamos a tu agente directamente en Telegram. Sin apps que instalar, listo para empezar a trabajar.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
