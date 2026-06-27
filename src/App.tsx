import { useState, useEffect, useRef } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Star,
  ChevronDown,
  Menu,
  X,
  Smile,
  Sparkles,
  Shield,
  Clock,
  Award,
  Heart,
  ArrowRight,
  CheckCircle2,
  Send,
  ChevronUp,
} from "lucide-react";

/* Custom Instagram Icon */
function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ─────────────────────── Intersection Observer Hook ─────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─────────────────────── Animated Section Wrapper ─────────────────────── */
function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────── Counter Animation ─────────────────────── */
function Counter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView();
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);
  return <span ref={ref} className="counter">{count}{suffix}</span>;
}

/* ═══════════════════════════ MAIN APP ═══════════════════════════ */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Accueil", href: "#hero" },
    { label: "À Propos", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Résultats", href: "#results" },
    { label: "Témoignages", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    {
      icon: <Smile className="w-8 h-8" />,
      title: "Hollywood Smile",
      desc: "Transformez votre sourire avec des facettes en porcelaine de dernière génération pour un résultat naturel et éclatant.",
      features: ["Facettes en porcelaine", "Résultat naturel", "Durabilité 15-20 ans"],
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Smile Design",
      desc: "Conception numérique de votre sourire idéal grâce aux technologies les plus avancées en dentisterie esthétique.",
      features: ["Conception numérique", "Simulation 3D", "Résultat prévisible"],
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Facettes Dentaires",
      desc: "Des facettes ultra-fines qui corrigent la forme, la couleur et l'alignement de vos dents en toute discrétion.",
      features: ["Ultra-fines 0.3mm", "Sans douleur", "Aspect naturel"],
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Blanchiment Dentaire",
      desc: "Éclaircissez vos dents de plusieurs teintes avec notre technique de blanchiment professionnel en cabinet.",
      features: ["Résultat immédiat", "Sans sensibilité", "Jusqu'à 8 teintes"],
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Implantologie",
      desc: "Remplacement durable des dents manquantes avec des implants de haute qualité pour retrouver un sourire complet.",
      features: ["Titane médical", "Pose guidée", "Récupération rapide"],
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Urgences Dentaires",
      desc: "Prise en charge rapide des urgences dentaires. Disponible pour vous soulager dans les plus brefs délais.",
      features: ["Réponse rapide", "Week-end inclus", "Douleur soulageée"],
    },
  ];

  const testimonials = [
    {
      name: "Sara M.",
      role: "Mannequin, Marrakech",
      text: "Dr Hadoui a transformé mon sourire avec les facettes Hollywood Smile. Le résultat est incroyable, naturel et lumineux. Je recommande à 100% !",
      rating: 5,
    },
    {
      name: "Ahmed B.",
      role: "Entrepreneur, Casablanca",
      text: "J'ai voyagé spécialement de Casablanca pour le Smile Design. Le professionnalisme et l'attention aux détails sont remarquables. Merci Dr Hadoui !",
      rating: 5,
    },
    {
      name: "Fatima Z.",
      role: "Avocate, Marrakech",
      text: "Une expérience exceptionnelle du début à la fin. Le cabinet est magnifique, l'équipe est adorable et le résultat dépasse toutes mes attentes.",
      rating: 5,
    },
    {
      name: "Youssef K.",
      role: "Médecin, Rabat",
      text: "En tant que professionnel de santé, je suis très exigeant. Dr Hadoui maîtrise parfaitement son art. Ses facettes sont d'un naturel impressionnant.",
      rating: 5,
    },
    {
      name: "Leila R.",
      role: "Influenceuse, Marrakech",
      text: "Mon sourire est ma marque. Dr Hadoui l'a sublimé tout en gardant mon identité. Un artiste ! Je ne pourrais plus aller ailleurs.",
      rating: 5,
    },
    {
      name: "Omar T.",
      role: "Architecte, Marrakech",
      text: "Le blanchiment et les facettes ont changé ma vie. Je souris avec confiance maintenant. L'équipe est professionnelle et à l'écoute.",
      rating: 5,
    },
  ];

  const stats = [
    { value: 5000, suffix: "+", label: "Sourires Transformés" },
    { value: 15, suffix: "+", label: "Années d'Expérience" },
    { value: 20, suffix: "K+", label: "Abonnés Instagram" },
    { value: 98, suffix: "%", label: "Satisfaction Patients" },
  ];

  return (
    <div className="font-inter text-slate-800 overflow-x-hidden">
      {/* ═══════ NAVBAR ═══════ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-teal-500/5 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              scrolled ? "bg-gradient-to-br from-teal-500 to-teal-700" : "bg-white/20 backdrop-blur-sm"
            }`}>
              <Smile className={`w-6 h-6 ${scrolled ? "text-white" : "text-white"}`} />
            </div>
            <div>
              <span className={`font-playfair font-bold text-lg leading-tight block transition-colors ${
                scrolled ? "text-navy-800" : "text-white"
              }`}>
                Dr Hadoui
              </span>
              <span className={`text-[10px] uppercase tracking-[0.2em] transition-colors ${
                scrolled ? "text-teal-600" : "text-teal-200"
              }`}>
                Cosmetic Dentist
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link text-sm font-medium transition-colors ${
                  scrolled ? "text-slate-600 hover:text-teal-600" : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/212681731532"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-full text-sm font-semibold shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              Prendre RDV
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-slate-800 hover:bg-slate-100" : "text-white hover:bg-white/10"
            }`}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden animate-slide-down bg-white/95 backdrop-blur-xl border-t border-teal-100 shadow-xl">
            <div className="px-4 py-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 text-slate-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/212681731532"
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-4 text-center px-4 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl font-semibold shadow-lg"
              >
                Prendre Rendez-vous
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/dental-clinic.jpg')" }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 hero-overlay" />

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-teal-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-200 text-sm mb-8">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Cosmetic Dentist & Smile Designer</span>
            </div>
          </div>

          <h1 className="animate-fade-in-up delay-200 font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-6">
            Votre Sourire,
            <br />
            <span className="text-shimmer">Notre Art</span>
          </h1>

          <p className="animate-fade-in-up delay-400 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Dr Nassim Hadoui — Spécialiste en dentisterie esthétique à Marrakech.
            Hollywood Smile, Facettes & Smile Design pour un sourire qui vous ressemble.
          </p>

          <div className="animate-fade-in-up delay-600 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/212681731532"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-full text-lg font-semibold shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Réservez Votre RDV
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+212524490349"
              className="flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-lg font-medium hover:bg-white/20 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              +212 524 490 349
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <a href="#about" className="text-white/40 hover:text-white/70 transition-colors">
              <ChevronDown className="w-8 h-8" />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════ STATS BAR ═══════ */}
      <section className="relative -mt-16 z-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/50 p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gradient-teal font-playfair">
                  <Counter end={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm text-slate-500 mt-1 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ═══════ */}
      <section id="about" className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image side */}
            <AnimatedSection>
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-teal-500/10">
                  <img
                    src="/images/smile-design.jpg"
                    alt="Dr Nassim Hadoui"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-navy-800 text-lg">15+ Ans</div>
                      <div className="text-sm text-slate-500">D'Expérience</div>
                    </div>
                  </div>
                </div>
                {/* Decorative dots */}
                <div className="absolute -top-4 -left-4 w-24 h-24 grid grid-cols-4 gap-2 opacity-30">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-teal-400" />
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Text side */}
            <AnimatedSection delay={200}>
              <div className="space-y-6">
                <div>
                  <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-sm font-semibold mb-4">
                    À Propos
                  </span>
                  <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-navy-800 leading-tight">
                    L'Art de Créer
                    <br />
                    <span className="text-gradient-teal">les Plus Beaux Sourires</span>
                  </h2>
                </div>

                <p className="text-slate-600 text-lg leading-relaxed">
                  Dr Nassim Hadoui est un dentiste esthétique renommé basé à Marrakech, spécialisé
                  dans la conception de sourires et les facettes Hollywood Smile. Avec plus de 15 ans
                  d'expérience et une passion pour l'excellence, il transforme les sourires en œuvres d'art.
                </p>

                <p className="text-slate-500 leading-relaxed">
                  Formé aux techniques les plus avancées en dentisterie esthétique, Dr Hadoui combine
                  précision technique et sens artistique pour offrir à chaque patient un sourire unique,
                  naturel et éclatant. Sa philosophie : un beau sourire commence par une écoute attentive.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  {[
                    "Smile Designer Certifié",
                    "Spécialiste Facettes",
                    "Hollywood Smile Expert",
                    "Co-fondateur Megagym Premium",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <a
                    href="https://www.instagram.com/dr.nassim.hadoui"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white rounded-full font-semibold hover:scale-105 transition-all shadow-lg"
                  >
                    <InstagramIcon className="w-5 h-5" />
                    @dr.nassim.hadoui
                  </a>
                  <span className="text-sm text-slate-400">20.4K Followers</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ═══════ SERVICES ═══════ */}
      <section id="services" className="py-24 sm:py-32 bg-gradient-to-b from-teal-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-sm font-semibold mb-4">
              Nos Services
            </span>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-navy-800 mb-4">
              Des Soins d'Excellence pour
              <br />
              <span className="text-gradient-teal">Votre Sourire</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Découvrez notre gamme complète de traitements de dentisterie esthétique,
              réalisés avec les technologies les plus avancées.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="card-hover bg-white rounded-2xl p-8 border border-slate-100 h-full group">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-navy-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 mb-5 leading-relaxed">{service.desc}</p>
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ RESULTS ═══════ */}
      <section id="results" className="py-24 sm:py-32 bg-navy-900 relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-teal-300 rounded-full text-sm font-semibold mb-4">
              Nos Résultats
            </span>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
              Des Transformations
              <br />
              <span className="text-shimmer">Extraordinaires</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Chaque sourire est unique. Découvrez quelques-unes de nos réalisations
              qui parlent d'elles-mêmes.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { img: "/images/hollywood-smile.jpg", title: "Hollywood Smile", desc: "Transformation complète avec facettes en porcelaine" },
              { img: "/images/smile-design.jpg", title: "Smile Design", desc: "Conception numérique pour un sourire harmonieux" },
              { img: "/images/dental-clinic.jpg", title: "Blanchiment Professionnel", desc: "Éclat et luminosité en une seule séance" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <h3 className="font-playfair text-2xl font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-white/70">{item.desc}</p>
                  </div>
                  {/* Gold badge */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-gold-500/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <a
              href="https://www.instagram.com/dr.nassim.hadoui"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 border border-white/20 text-white rounded-full font-semibold hover:bg-white/20 transition-all duration-300"
            >
              <InstagramIcon className="w-5 h-5" />
              Voir Plus sur Instagram
              <ArrowRight className="w-5 h-5" />
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════ PROCESS ═══════ */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-sm font-semibold mb-4">
              Notre Processus
            </span>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-navy-800 mb-4">
              Vers Votre Nouveau
              <br />
              <span className="text-gradient-teal">Sourire en 4 Étapes</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-teal-200 via-teal-400 to-teal-200" />

            {[
              { step: "01", title: "Consultation", desc: "Écoute de vos souhaits et examen complet de votre sourire", icon: <MessageCircle className="w-6 h-6" /> },
              { step: "02", title: "Smile Design", desc: "Conception numérique et simulation 3D de votre futur sourire", icon: <Sparkles className="w-6 h-6" /> },
              { step: "03", title: "Traitement", desc: "Réalisation précise avec des matériaux de première qualité", icon: <Shield className="w-6 h-6" /> },
              { step: "04", title: "Résultat", desc: "Votre nouveau sourire éclatant, naturel et harmonieux", icon: <Smile className="w-6 h-6" /> },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 150} className="text-center relative">
                <div className="relative mx-auto w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-teal-500/25 mb-6 z-10">
                  {item.icon}
                </div>
                <div className="text-5xl font-playfair font-bold text-teal-100 mb-2">{item.step}</div>
                <h3 className="font-playfair text-xl font-bold text-navy-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section id="testimonials" className="py-24 sm:py-32 bg-gradient-to-b from-white to-teal-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-sm font-semibold mb-4">
              Témoignages
            </span>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-navy-800 mb-4">
              Ce Que Disent
              <br />
              <span className="text-gradient-teal">Nos Patients</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              La satisfaction de nos patients est notre plus grande fierté.
              Découvrez leurs témoignages authentiques.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="testimonial-card card-hover bg-white rounded-2xl p-8 border border-slate-100 h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-navy-800">{t.name}</div>
                      <div className="text-sm text-slate-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA / BOOKING ═══════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-700 to-navy-800" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-white/20 rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-white/20 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/10 rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-200 text-sm mb-8">
              <Clock className="w-4 h-4" />
              Réponse sous 24h
            </div>

            <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Prêt à Transformer
              <br />
              Votre Sourire ?
            </h2>

            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Prenez rendez-vous dès maintenant avec Dr Nassim Hadoui pour une consultation
              personnalisée. Votre nouveau sourire n'est qu'à un message de distance.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/212681731532"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-10 py-5 bg-white text-teal-700 rounded-full text-lg font-bold shadow-2xl hover:scale-105 transition-all duration-300 animate-pulse-glow"
              >
                <MessageCircle className="w-6 h-6" />
                Réserver par WhatsApp
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+212524490349"
                className="flex items-center gap-3 px-10 py-5 bg-white/10 border border-white/30 text-white rounded-full text-lg font-semibold hover:bg-white/20 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                Appeler Maintenant
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-6 text-white/40 text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Consultation gratuite
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Devis personnalisé
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Paiement flexible
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════ CONTACT ═══════ */}
      <section id="contact" className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-sm font-semibold mb-4">
              Contact
            </span>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-navy-800 mb-4">
              Venez Nous
              <br />
              <span className="text-gradient-teal">Rencontrer</span>
            </h2>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <AnimatedSection>
              <div className="space-y-6">
                {/* Map */}
                <div className="rounded-2xl overflow-hidden shadow-lg h-64 bg-slate-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3396.5532!2d-8.0!3d31.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM3JzQ4LjAiTiA4wrAwMCcwMC4wIlc!5e0!3m2!1sfr!2sma!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation Dr Hadoui"
                  />
                </div>

                {/* Contact cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <a
                    href="tel:+212524490349"
                    className="flex items-center gap-4 p-5 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500">Téléphone</div>
                      <div className="font-semibold text-navy-800">+212 524 490 349</div>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/212681731532"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500">WhatsApp</div>
                      <div className="font-semibold text-navy-800">+212 681 731 532</div>
                    </div>
                  </a>

                  <a
                    href="https://www.instagram.com/dr.nassim.hadoui"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      <InstagramIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500">Instagram</div>
                      <div className="font-semibold text-navy-800">@dr.nassim.hadoui</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-5 bg-gold-50 rounded-xl">
                    <div className="w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center text-white">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500">Adresse</div>
                      <div className="font-semibold text-navy-800">Marrakech, Maroc</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={200}>
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <h3 className="font-playfair text-2xl font-bold text-navy-800 mb-2">
                  Envoyez-nous un Message
                </h3>
                <p className="text-slate-500 mb-6">
                  Remplissez le formulaire et nous vous répondrons dans les plus brefs délais.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.target as HTMLFormElement;
                    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
                    const service = (form.elements.namedItem("service") as HTMLSelectElement).value;
                    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
                    const waMessage = `Bonjour Dr Hadoui, je suis ${name}.\nTéléphone: ${phone}\nService souhaité: ${service}\nMessage: ${message}`;
                    window.open(
                      `https://wa.me/212681731532?text=${encodeURIComponent(waMessage)}`,
                      "_blank"
                    );
                  }}
                  className="space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Nom complet</label>
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="Votre nom"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Téléphone</label>
                      <input
                        name="phone"
                        type="tel"
                        required
                        placeholder="+212 6XX XXX XXX"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Service souhaité</label>
                    <select
                      name="service"
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                    >
                      <option value="">Sélectionnez un service</option>
                      <option value="Hollywood Smile">Hollywood Smile</option>
                      <option value="Smile Design">Smile Design</option>
                      <option value="Facettes Dentaires">Facettes Dentaires</option>
                      <option value="Blanchiment Dentaire">Blanchiment Dentaire</option>
                      <option value="Implantologie">Implantologie</option>
                      <option value="Urgence Dentaire">Urgence Dentaire</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Décrivez votre besoin..."
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl font-semibold shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-[1.02] transition-all duration-300"
                  >
                    <Send className="w-5 h-5" />
                    Envoyer via WhatsApp
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="bg-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <Smile className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-playfair font-bold text-lg">Dr Nassim Hadoui</div>
                  <div className="text-xs text-teal-400 uppercase tracking-widest">Cosmetic Dentist & Smile Designer</div>
                </div>
              </div>
              <p className="text-white/40 leading-relaxed max-w-md mb-6">
                Spécialiste en dentisterie esthétique à Marrakech. Hollywood Smile, Facettes
                et Smile Design pour transformer votre sourire en œuvre d'art.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/dr.nassim.hadoui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-500 hover:via-pink-500 hover:to-orange-400 transition-all duration-300"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/212681731532"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-green-500 transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a
                  href="tel:+212524490349"
                  className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-teal-500 transition-all duration-300"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Navigation</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-white/40 hover:text-teal-400 transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2">
                {services.slice(0, 5).map((s) => (
                  <li key={s.title}>
                    <a href="#services" className="text-white/40 hover:text-teal-400 transition-colors text-sm">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="section-divider mb-8" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/30">
            <p>© {new Date().getFullYear()} Dr Nassim Hadoui — Tous droits réservés</p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Marrakech, Maroc
            </p>
          </div>
        </div>
      </footer>

      {/* ═══════ FLOATING WHATSAPP BUTTON ═══════ */}
      <a
        href="https://wa.me/212681731532"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/30 hover:bg-green-600"
        aria-label="Contactez-nous sur WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* ═══════ SCROLL TO TOP ═══════ */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-teal-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-teal-500/30 hover:bg-teal-600 transition-all animate-fade-in-up"
          aria-label="Retour en haut"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
