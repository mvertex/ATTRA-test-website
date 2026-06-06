import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  TrendingUp, Megaphone, BarChart3, Target, Sparkles,
  Zap, Star, ChevronRight, Mail, User, MessageSquare,
  CheckCircle2, ArrowRight, Menu, X, Phone
} from "lucide-react";
import { ContainerScroll } from "./components/ui/container-scroll-animation";
import CustomCursor from "./components/CustomCursor";
import "./index.css";

function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const dirs: Record<string, object> = { up: { y: 40 }, left: { x: -40 }, right: { x: 40 }, none: {} };
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...dirs[direction] }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CTAButton({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <motion.a
      href="#contacto"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2 font-display font-bold rounded-full bg-[#FF6B5B] text-white shadow-lg transition-shadow hover:shadow-xl ${
        size === "lg" ? "px-10 py-5 text-lg" : "px-7 py-4 text-base"
      }`}
      style={{ boxShadow: "0 8px 32px rgba(255,107,91,0.40)" }}
    >
      Agenda ahora una reunión GRATIS
      <ArrowRight className="w-5 h-5" />
    </motion.a>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Servicios", href: "#servicios" },
    { label: "Precios", href: "#precios" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={scrolled ? { background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)", boxShadow: "0 4px 24px rgba(29,111,189,0.08)" } : {}}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src="/logo.png" alt="ATTRA" className="h-10 w-auto" />
        </a>
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-body font-medium text-[#0D1F35]/70 hover:text-[#1D6FBD] transition-colors text-sm">
              {l.label}
            </a>
          ))}
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-2.5 bg-[#1D6FBD] text-white rounded-full text-sm font-display font-semibold"
            style={{ boxShadow: "0 4px 16px rgba(29,111,189,0.30)" }}
          >
            Reunión gratis
          </motion.a>
        </div>
        <button className="md:hidden text-[#0D1F35]" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-[#1D6FBD]/10 px-5 pb-5 flex flex-col gap-4 overflow-hidden"
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-body font-medium text-[#0D1F35]/80 py-2 text-base">
                {l.label}
              </a>
            ))}
            <a href="#contacto" onClick={() => setOpen(false)} className="font-display font-bold text-[#1D6FBD]">
              Reunión gratis →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section className="bg-mesh min-h-screen flex flex-col pt-16">
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center gap-6 px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-body font-medium"
              style={{ background: "rgba(29,111,189,0.10)", color: "#1D6FBD", border: "1px solid rgba(29,111,189,0.20)" }}
            >
              <Sparkles className="w-4 h-4" />
              Agencia de marketing digital · México
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-display font-extrabold text-5xl md:text-7xl text-[#0D1F35] leading-tight tracking-tight"
            >
              Haz crecer tu marca{" "}
              <span className="text-gradient">sin límites</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="font-body text-lg md:text-xl text-[#0D1F35]/60 max-w-xl"
            >
              Estrategias de marketing digital que convierten visitas en clientes reales para tu negocio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.65 }}
            >
              <CTAButton size="lg" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="flex flex-wrap justify-center items-center gap-4 text-sm font-body text-[#0D1F35]/50"
            >
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#3ECFB2]" /> Sin costo ni compromiso</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#3ECFB2]" /> Resultados en 30 días</span>
            </motion.div>
          </div>
        }
      >
        <div className="w-full h-full flex items-center justify-center rounded-xl overflow-hidden relative"
          style={{ background: "linear-gradient(135deg, #0D1F35 0%, #1D6FBD 60%, #3FA3E8 100%)" }}
        >
          <div className="absolute inset-0 opacity-25"
            style={{ backgroundImage: "radial-gradient(circle at 30% 30%, #FFD34E 0%, transparent 40%), radial-gradient(circle at 70% 70%, #3ECFB2 0%, transparent 40%)" }}
          />
          <div className="relative z-10 flex flex-col items-center gap-6 p-8 text-center">
            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
              {[
                { label: "Clientes activos", value: "180+", bg: "rgba(255,211,78,0.18)", color: "#FFD34E" },
                { label: "ROI promedio", value: "4.2x", bg: "rgba(62,207,178,0.18)", color: "#3ECFB2" },
                { label: "Proyectos exitosos", value: "320+", bg: "rgba(255,107,91,0.18)", color: "#FF6B5B" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl p-4 backdrop-blur" style={{ background: s.bg }}>
                  <div className="font-display font-bold text-3xl" style={{ color: s.color }}>{s.value}</div>
                  <div className="font-body text-xs mt-1 text-white/70">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {["SEO", "Google Ads", "Meta Ads", "Email Marketing", "Branding", "Contenido"].map((tag) => (
                <span key={tag} className="text-white text-xs font-body font-medium px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.20)" }}>
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-white/60 font-body text-sm max-w-xs">
              Tu negocio merece estar donde están tus clientes. Nosotros te llevamos ahí.
            </p>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}

function SocialProof() {
  const logos = [
    { name: "TechMéxico", icon: "🖥️" },
    { name: "Restaurante El Sol", icon: "🍽️" },
    { name: "Moda Urbana", icon: "👗" },
    { name: "Clínica Vida", icon: "🏥" },
    { name: "Bienes Raíces PRO", icon: "🏠" },
    { name: "Academia Digital", icon: "🎓" },
  ];

  return (
    <section className="bg-white py-14 px-4">
      <div className="max-w-5xl mx-auto">
        <FadeIn className="text-center mb-10">
          <p className="font-body text-[#0D1F35]/40 text-sm font-medium uppercase tracking-widest">
            Empresas que ya crecen con ATTRA
          </p>
        </FadeIn>
        <div className="flex flex-wrap justify-center gap-4 md:gap-5">
          {logos.map((l, i) => (
            <FadeIn key={l.name} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -4, scale: 1.03 }}
                className="flex items-center gap-3 rounded-2xl px-5 py-3 shadow-sm"
                style={{ background: "#F0F7FF", border: "1px solid rgba(29,111,189,0.10)" }}
              >
                <span className="text-2xl">{l.icon}</span>
                <span className="font-body font-semibold text-[#0D1F35]/70 text-sm">{l.name}</span>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const cards = [
    {
      icon: <Target className="w-7 h-7" />,
      title: "Audiencias hiper-segmentadas",
      desc: "Llegamos exactamente a quién necesita tu producto, sin desperdiciar un peso de tu presupuesto.",
      gradient: "linear-gradient(135deg, #1D6FBD, #3FA3E8)",
      bg: "rgba(29,111,189,0.05)",
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      title: "Resultados medibles en 30 días",
      desc: "Dashboard en tiempo real para que veas cada clic, cada lead y cada venta generada por tu inversión.",
      gradient: "linear-gradient(135deg, #3ECFB2, #3FA3E8)",
      bg: "rgba(62,207,178,0.05)",
    },
    {
      icon: <Megaphone className="w-7 h-7" />,
      title: "Contenido que engancha",
      desc: "Creamos piezas visuales y textos que detienen el scroll y convierten seguidores en compradores.",
      gradient: "linear-gradient(135deg, #FF6B5B, #FFD34E)",
      bg: "rgba(255,107,91,0.05)",
    },
    {
      icon: <BarChart3 className="w-7 h-7" />,
      title: "SEO que te posiciona primero",
      desc: "Tu negocio aparece en los primeros resultados de Google cuando tus clientes te buscan.",
      gradient: "linear-gradient(135deg, #FFD34E, #3ECFB2)",
      bg: "rgba(255,211,78,0.06)",
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: "Automatización de ventas",
      desc: "Flujos de email y WhatsApp que trabajan 24/7 para nutrir tus prospectos y cerrar ventas.",
      gradient: "linear-gradient(135deg, #3FA3E8, #1D6FBD)",
      bg: "rgba(63,163,232,0.05)",
    },
    {
      icon: <Sparkles className="w-7 h-7" />,
      title: "Estrategia a tu medida",
      desc: "No vendemos paquetes genéricos. Cada plan nace del análisis profundo de tu negocio y mercado.",
      gradient: "linear-gradient(135deg, #1D6FBD, #FF6B5B)",
      bg: "rgba(29,111,189,0.05)",
    },
  ];

  return (
    <section id="servicios" className="bg-mesh py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="font-body font-semibold text-sm uppercase tracking-widest text-[#1D6FBD]">
            Nuestros servicios
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-[#0D1F35] mt-3 leading-tight">
            Todo lo que tu marca necesita<br className="hidden md:block" /> para dominar el digital
          </h2>
          <p className="font-body text-[#0D1F35]/55 mt-4 text-lg max-w-xl mx-auto">
            Un equipo completo de especialistas dedicado a hacer crecer tu negocio.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.08} direction="up">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="rounded-3xl p-7 border border-white/60 shadow-sm h-full"
                style={{ background: c.bg, transition: "box-shadow 0.25s" }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl text-white mb-5 shadow-lg"
                  style={{ background: c.gradient }}>
                  {c.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-[#0D1F35] mb-2">{c.title}</h3>
                <p className="font-body text-[#0D1F35]/60 text-sm leading-relaxed">{c.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$8,500",
      desc: "Para negocios que recién comienzan su presencia digital.",
      features: ["Gestión de 1 red social", "8 publicaciones al mes", "Campañas básicas en Meta Ads", "Reporte mensual", "Soporte por correo"],
      cta: "Comenzar ahora",
      highlight: false,
    },
    {
      name: "Growth",
      price: "$18,000",
      desc: "El plan más popular para escalar con resultados constantes.",
      features: ["Gestión de 3 redes sociales", "20 publicaciones al mes", "Google Ads + Meta Ads", "SEO on-page completo", "Automatización de leads", "Reporte semanal + llamada", "Soporte prioritario"],
      cta: "Agenda tu reunión GRATIS",
      highlight: true,
    },
    {
      name: "Élite",
      price: "$35,000",
      desc: "Para empresas listas para liderar su industria en digital.",
      features: ["Gestión ilimitada de canales", "Contenido fotográfico y video", "Estrategia full-funnel", "Embudo de ventas automatizado", "CRM + integración de WhatsApp", "Sesión estratégica semanal", "Gerente de cuenta dedicado"],
      cta: "Contactar equipo",
      highlight: false,
    },
  ];

  return (
    <section id="precios" className="bg-white py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="font-body font-semibold text-sm uppercase tracking-widest text-[#FF6B5B]">
            Precios transparentes
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-[#0D1F35] mt-3 leading-tight">
            Invierte en crecimiento real
          </h2>
          <p className="font-body text-[#0D1F35]/55 mt-4 text-lg max-w-xl mx-auto">
            Sin contratos eternos. Sin letras chicas. Solo resultados.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.1} direction="up">
              <motion.div
                whileHover={{ y: p.highlight ? -4 : -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative rounded-[2rem] p-8 border-2 transition-all"
                style={p.highlight
                  ? { background: "#0D1F35", borderColor: "#1D6FBD", boxShadow: "0 24px 60px rgba(29,111,189,0.25)" }
                  : { background: "#F0F7FF", borderColor: "rgba(29,111,189,0.15)" }
                }
              >
                {p.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="font-display font-bold text-xs px-4 py-1.5 rounded-full text-white"
                      style={{ background: "#FF6B5B", boxShadow: "0 4px 16px rgba(255,107,91,0.40)" }}>
                      ⭐ Más popular
                    </span>
                  </div>
                )}

                <div className="font-display font-bold text-sm uppercase tracking-wider mb-1"
                  style={{ color: p.highlight ? "#3FA3E8" : "#1D6FBD" }}>
                  {p.name}
                </div>
                <div className="flex items-end gap-1 mt-2 mb-3">
                  <span className="font-display font-extrabold text-5xl" style={{ color: p.highlight ? "#fff" : "#0D1F35" }}>
                    {p.price}
                  </span>
                  <span className="font-body text-base mb-2" style={{ color: p.highlight ? "rgba(255,255,255,0.4)" : "rgba(13,31,53,0.35)" }}>
                    /mes
                  </span>
                </div>
                <p className="font-body text-sm mb-7" style={{ color: p.highlight ? "rgba(255,255,255,0.55)" : "rgba(13,31,53,0.55)" }}>
                  {p.desc}
                </p>

                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: p.highlight ? "#3ECFB2" : "#1D6FBD" }} />
                      <span className="font-body text-sm" style={{ color: p.highlight ? "rgba(255,255,255,0.75)" : "rgba(13,31,53,0.70)" }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <motion.a
                  href="#contacto"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-full font-display font-bold text-sm transition-all"
                  style={p.highlight
                    ? { background: "#FF6B5B", color: "#fff", boxShadow: "0 8px 24px rgba(255,107,91,0.40)" }
                    : { background: "rgba(29,111,189,0.10)", color: "#1D6FBD" }
                  }
                >
                  {p.cta} <ChevronRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCTA() {
  return (
    <section className="py-24 px-4 relative overflow-hidden" style={{ background: "#0D1F35" }}>
      <div className="absolute inset-0 opacity-30"
        style={{ backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(63,163,232,0.5) 0%, transparent 55%), radial-gradient(ellipse at 80% 50%, rgba(62,207,178,0.35) 0%, transparent 55%)" }} />
      <div className="relative max-w-3xl mx-auto text-center">
        <FadeIn direction="up">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-body mb-6"
            style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.70)", border: "1px solid rgba(255,255,255,0.15)" }}>
            <Phone className="w-4 h-4" /> Consulta gratuita de 30 minutos
          </div>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white leading-tight mb-6">
            ¿Listo para multiplicar tus ventas?
          </h2>
          <p className="font-body text-lg max-w-xl mx-auto mb-10" style={{ color: "rgba(255,255,255,0.50)" }}>
            Más de 180 empresas ya confían en ATTRA. La primera reunión es sin costo y sin compromisos.
          </p>
          <CTAButton size="lg" />
        </FadeIn>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    {
      name: "Daniela Ruiz",
      role: "Directora, Moda Urbana",
      avatar: "https://i.pravatar.cc/80?img=47",
      stars: 5,
      quote: "En tres meses pasamos de 200 visitas al día a más de 2,000. ATTRA entendió perfectamente qué necesitaba mi marca y lo ejecutaron con una velocidad impresionante.",
    },
    {
      name: "Carlos Mendoza",
      role: "CEO, TechMéxico Solutions",
      avatar: "https://i.pravatar.cc/80?img=12",
      stars: 5,
      quote: "Invertimos $18,000 en el plan Growth y en el primer mes recuperamos más de 4 veces la inversión. El seguimiento semanal es lo que más valoro.",
    },
    {
      name: "Sofía Herrera",
      role: "Fundadora, Clínica Vida",
      avatar: "https://i.pravatar.cc/80?img=32",
      stars: 5,
      quote: "Hoy el 60% de mis nuevos pacientes me encuentran por Google o Instagram gracias a ATTRA. Nunca pensé que una clínica pequeña pudiera tener tanta presencia digital.",
    },
  ];

  return (
    <section id="testimonios" className="bg-mesh py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="font-body font-semibold text-sm uppercase tracking-widest text-[#3ECFB2]">
            Historias reales
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-[#0D1F35] mt-3 leading-tight">
            Clientes que ya crecen con nosotros
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.1} direction="up">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white rounded-[2rem] p-8 shadow-md flex flex-col gap-5"
                style={{ border: "1px solid rgba(29,111,189,0.07)" }}
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <Star key={j} className="w-5 h-5" style={{ fill: "#FFD34E", color: "#FFD34E" }} />
                  ))}
                </div>
                <p className="font-body text-[#0D1F35]/70 text-base leading-relaxed flex-1">
                  "{r.quote}"
                </p>
                <div className="flex items-center gap-3 pt-2" style={{ borderTop: "1px solid rgba(29,111,189,0.07)" }}>
                  <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-[#1D6FBD]/20" />
                  <div>
                    <div className="font-display font-bold text-sm text-[#0D1F35]">{r.name}</div>
                    <div className="font-body text-xs text-[#0D1F35]/45">{r.role}</div>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass = "w-full rounded-2xl px-5 py-4 font-body text-[#0D1F35] text-sm focus:outline-none transition-colors"

  return (
    <section id="contacto" className="bg-white py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <FadeIn className="text-center mb-12">
          <span className="font-body font-semibold text-sm uppercase tracking-widest text-[#1D6FBD]">
            Contáctanos
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-[#0D1F35] mt-3 leading-tight">
            Cuéntanos sobre tu negocio
          </h2>
          <p className="font-body text-[#0D1F35]/55 mt-4 text-lg">
            Responderemos en menos de 24 horas con una propuesta personalizada.
          </p>
        </FadeIn>

        <FadeIn direction="up">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
                  style={{ background: "rgba(62,207,178,0.12)" }}>
                  <CheckCircle2 className="w-10 h-10 text-[#3ECFB2]" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#0D1F35] mb-3">¡Mensaje enviado!</h3>
                <p className="font-body text-[#0D1F35]/55">
                  Nuestro equipo se pondrá en contacto contigo muy pronto.
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={handleSubmit} className="flex flex-col gap-4" exit={{ opacity: 0 }}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0D1F35]/30" />
                    <input type="text" placeholder="Tu nombre" required value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`${inputClass} pl-11`}
                      style={{ background: "#F0F7FF", border: "2px solid rgba(29,111,189,0.15)" }}
                      onFocus={(e) => e.target.style.borderColor = "#1D6FBD"}
                      onBlur={(e) => e.target.style.borderColor = "rgba(29,111,189,0.15)"}
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0D1F35]/30" />
                    <input type="email" placeholder="Tu correo electrónico" required value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`${inputClass} pl-11`}
                      style={{ background: "#F0F7FF", border: "2px solid rgba(29,111,189,0.15)" }}
                      onFocus={(e) => e.target.style.borderColor = "#1D6FBD"}
                      onBlur={(e) => e.target.style.borderColor = "rgba(29,111,189,0.15)"}
                    />
                  </div>
                </div>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-[#0D1F35]/30" />
                  <textarea placeholder="Cuéntanos sobre tu negocio y tus metas de crecimiento..." required rows={5}
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputClass} pl-11 resize-none`}
                    style={{ background: "#F0F7FF", border: "2px solid rgba(29,111,189,0.15)" }}
                    onFocus={(e) => e.target.style.borderColor = "#1D6FBD"}
                    onBlur={(e) => e.target.style.borderColor = "rgba(29,111,189,0.15)"}
                  />
                </div>
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full py-5 text-white rounded-full font-display font-bold text-base flex items-center justify-center gap-2"
                  style={{ background: "#1D6FBD", boxShadow: "0 8px 32px rgba(29,111,189,0.35)" }}
                >
                  Enviar mensaje <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-4" style={{ background: "#0D1F35" }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="ATTRA" className="h-10 w-auto" style={{ filter: "brightness(0) invert(1)", opacity: 0.85 }} />
          <span className="font-display font-bold text-lg" style={{ color: "rgba(255,255,255,0.80)" }}>ATTRA</span>
        </div>
        <div className="flex flex-wrap gap-6 justify-center">
          {[["Servicios", "#servicios"], ["Precios", "#precios"], ["Testimonios", "#testimonios"], ["Contacto", "#contacto"]].map(([l, h]) => (
            <a key={l} href={h} className="font-body text-sm transition-colors" style={{ color: "rgba(255,255,255,0.35)" }}
              onMouseEnter={(e) => (e.target as HTMLAnchorElement).style.color = "#fff"}
              onMouseLeave={(e) => (e.target as HTMLAnchorElement).style.color = "rgba(255,255,255,0.35)"}
            >
              {l}
            </a>
          ))}
        </div>
        <p className="font-body text-sm" style={{ color: "rgba(255,255,255,0.28)" }}>
          © 2026 ATTRA. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <Pricing />
      <BottomCTA />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
