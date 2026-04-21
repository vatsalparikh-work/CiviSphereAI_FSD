import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { HiArrowRight, HiHeart, HiLightningBolt, HiUserGroup, HiMap, HiChartBar, HiChat, HiSparkles } from 'react-icons/hi';

const stats = [
  { value: 15420, label: 'Resources Shared',   suffix: '+' },
  { value: 8930,  label: 'People Helped',      suffix: '+' },
  { value: 2450,  label: 'Active Volunteers',  suffix: '+' },
  { value: 187,   label: 'Tons CO₂ Saved',     suffix: 't' },
];

const features = [
  { icon: <HiHeart />,       title: 'Smart Resource Sharing', desc: 'AI matches donors with those in need. Donate, lend, or exchange resources across your hyperlocal community.',   gradient: 'from-[#ff5f6e] to-[#cc2a3a]' },
  { icon: <HiMap />,         title: 'Command-Center Map',     desc: 'Live hyperlocal map with pulsing markers, heatmaps, volunteer tracking, and demand hotspot analytics.',       gradient: 'from-[#00e5b0] to-[#00b88a]' },
  { icon: <HiLightningBolt />, title: 'Disaster Response',   desc: 'Real-time emergency response workflows for floods, fires, food shortages, and medical urgencies.',             gradient: 'from-[#ffb020] to-[#d97706]' },
  { icon: <HiUserGroup />,   title: 'Volunteer Intelligence', desc: 'Coordinate pickups, join donation drives, and track your volunteer hours, missions, and community impact.',     gradient: 'from-[#4d8eff] to-[#0057d9]' },
  { icon: <HiChartBar />,    title: 'ESG & AI Analytics',    desc: 'Demand forecasting, fraud detection, SDG impact tracking, and carbon footprint reporting powered by AI.',        gradient: 'from-[#b08aff] to-[#6d28d9]' },
  { icon: <HiChat />,        title: 'CiviBot AI Assistant',  desc: 'Context-aware AI chatbot with page intelligence, urgency detection, disaster routing, and voice input.',         gradient: 'from-[#00d4c8] to-[#0891b2]' },
];

const ease = [0.16, 1, 0.3, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28, filter: 'blur(12px)' },
  animate: { opacity: 1, y: 0,  filter: 'blur(0px)'  },
  transition: { duration: 0.9, delay, ease },
});

export default function Landing() {
  return (
    <div className="min-h-screen w-full bg-[var(--color-surface)] text-[var(--color-on-surface-variant)] overflow-x-hidden">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 w-full z-50 ethereal-glass border-b border-[var(--color-outline-variant)]">
        <div className="w-full max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-intelligence flex items-center justify-center shadow-[0_0_18px_rgba(77,142,255,0.4)]">
              <HiSparkles className="text-white text-[16px]" />
            </div>
            <div>
              <span className="text-[15px] font-black text-[var(--color-on-surface)] tracking-tight">CiviSphere</span>
              <span className="ml-1 text-[11px] font-bold gradient-intelligence tracking-widest">AI</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="label-text hover:text-[var(--color-on-surface)] text-[11px] font-bold transition-colors uppercase tracking-widest">Features</a>
            <a href="#impact"   className="label-text hover:text-[var(--color-on-surface)] text-[11px] font-bold transition-colors uppercase tracking-widest">Impact</a>
            <div className="w-px h-5 bg-[var(--color-outline-variant)] opacity-60" />
            <Link to="/login"    className="label-text hover:text-[var(--color-on-surface)] text-[11px] font-bold transition-colors uppercase tracking-widest">Sign In</Link>
            <Link to="/register" className="btn-ethereal py-2">Get Started</Link>
          </div>
          <Link to="/register" className="md:hidden btn-ethereal py-2">Join</Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative w-full min-h-screen overflow-hidden flex items-center">
        {/* Ambient glows */}
        <div className="absolute top-1/3 left-1/5 w-[700px] h-[700px] bg-[var(--color-primary-dim)] opacity-8 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/5 w-[600px] h-[600px] bg-[var(--color-secondary)] opacity-[0.06] rounded-full blur-[150px]" />
        <div className="absolute top-2/3 left-2/3 w-[400px] h-[400px] bg-[var(--color-tertiary)] opacity-[0.05] rounded-full blur-[120px]" />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

        <div className="w-full max-w-6xl mx-auto px-6 pt-24 pb-20 relative z-10">
          <div className="w-full text-center max-w-4xl mx-auto flex flex-col items-center pt-16">

            <motion.div {...fadeUp(0)}>
              <span className="chip-intelligence mb-8">
                <span className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse" style={{ boxShadow: '0 0 6px rgba(0,229,176,0.8)' }} />
                AI-Driven Hyperlocal Civic Intelligence
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.12)} className="text-[clamp(2.8rem,8vw,5.5rem)] font-black leading-[1.04] tracking-tighter text-[var(--color-on-surface)] mb-6">
              Empowering communities<br />
              with <span className="gradient-aurora" style={{ filter: 'drop-shadow(0 0 24px rgba(77,142,255,0.35))' }}>AI intelligence</span>
            </motion.h1>

            <motion.p {...fadeUp(0.22)} className="text-[clamp(1rem,2.5vw,1.2rem)] text-[var(--color-on-surface-variant)] mb-12 max-w-2xl text-center leading-relaxed font-medium">
              Share resources, support neighbors, coordinate volunteers, and respond to emergencies —
              all powered by <strong className="text-[var(--color-on-surface)]">CiviSphere AI</strong>.
            </motion.p>

            <motion.div {...fadeUp(0.32)} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Link to="/register" className="btn-ethereal px-10 py-4 w-full sm:w-auto text-[15px]">
                Start Making Impact <HiArrowRight className="text-xl" />
              </Link>
              <Link to="/login" className="btn-outline-ethereal px-10 py-4 w-full sm:w-auto text-[15px]">
                Sign In
              </Link>
            </motion.div>
          </div>

          {/* ── Stats ── */}
          <motion.div {...fadeUp(0.5)} className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 mt-24 max-w-4xl mx-auto">
            {stats.map((stat, i) => (
              <div key={i} className="card-level-2 p-6 flex flex-col items-center justify-center relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-intelligence opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-2xl" />
                <div className="text-3xl lg:text-4xl font-black text-[var(--color-on-surface)] tracking-tight mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="label-text text-[10px] font-bold uppercase tracking-widest text-[var(--color-primary)]">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="w-full py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-surface-container-low)]" />
        <div className="absolute left-[-15%] top-0 w-[900px] h-[900px] bg-[var(--color-primary)] opacity-[0.025] rounded-full blur-[180px]" />

        <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
          <div className="w-full text-center mb-20">
            <span className="label-text text-[var(--color-primary)] text-[11px] font-bold uppercase tracking-[0.35em]">Capabilities</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6 text-[var(--color-on-surface)] tracking-tighter">
              Everything your community needs
            </h2>
            <p className="text-[var(--color-on-surface-variant)] text-lg max-w-xl mx-auto font-medium">
              AI-powered tools for resource sharing, volunteer coordination, disaster response, and civic intelligence.
            </p>
          </div>

          <div className="w-full grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease }}
                className="card-level-2 p-8 group flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-white text-2xl mb-7 group-hover:scale-110 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition-all duration-300`}>
                  {f.icon}
                </div>
                <h3 className="text-[17px] font-bold text-[var(--color-on-surface)] mb-3 tracking-tight">{f.title}</h3>
                <p className="text-[var(--color-on-surface-variant)] text-[14px] leading-relaxed flex-grow">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT ── */}
      <section id="impact" className="w-full py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-surface)]" />
        <div className="absolute right-0 bottom-0 w-[800px] h-[800px] bg-[var(--color-tertiary)] opacity-[0.03] rounded-full blur-[180px]" />

        <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
          <div className="w-full text-center mb-20">
            <span className="label-text text-[var(--color-success)] text-[11px] font-bold uppercase tracking-[0.35em]">Real Impact</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6 text-[var(--color-on-surface)] tracking-tighter">
              Measurable community change
            </h2>
            <p className="text-[var(--color-on-surface-variant)] text-lg max-w-xl mx-auto font-medium">
              Every donation, volunteer hour, and resource shared creates traceable, sustainable impact.
            </p>
          </div>

          <div className="w-full grid md:grid-cols-3 gap-8">
            {[
              { icon: '🌱', value: '87,000', label: 'kg Waste Diverted',     desc: 'Resources redirected from landfills to communities in need' },
              { icon: '🎓', value: '3,200',  label: 'Students Supported',    desc: 'Education resources including laptops, books, and school kits' },
              { icon: '🏥', value: '12,500', label: 'Medical Aid Delivered', desc: 'First aid kits, medicine, and health supplies distributed' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7, ease }}
                className="card-level-3 p-10 text-center flex flex-col items-center justify-center"
              >
                <div className="text-5xl mb-5">{item.icon}</div>
                <div className="text-4xl font-black gradient-sovereign mb-2 tracking-tighter">{item.value}</div>
                <h3 className="label-text text-[12px] font-bold text-[var(--color-on-surface)] mb-3 uppercase tracking-widest">{item.label}</h3>
                <p className="text-[var(--color-on-surface-variant)] text-[13px]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="w-full py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(77,142,255,0.08)] via-transparent to-[rgba(0,212,200,0.06)]" />
        <div className="w-full max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-[var(--color-on-surface)] tracking-tighter leading-tight">
              Ready to build a<br />
              <span className="gradient-aurora">smarter community?</span>
            </h2>
            <p className="text-[var(--color-on-surface-variant)] text-xl mb-12 font-medium">
              Join thousands of civic members, volunteers, and NGOs powering sustainable change with AI.
            </p>
            <Link to="/register" className="btn-ethereal px-10 py-5 text-[17px]">
              Join CiviSphere AI <HiArrowRight className="text-xl" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="w-full bg-[var(--color-surface-container-low)] pt-20 pb-12 border-t border-[var(--color-outline-variant)]">
        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="w-full grid md:grid-cols-4 gap-12 mb-16">
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-gradient-intelligence flex items-center justify-center shadow-lg">
                  <HiSparkles className="text-white text-[15px]" />
                </div>
                <div>
                  <span className="font-black text-[15px] text-[var(--color-on-surface)] tracking-tight">CiviSphere</span>
                  <span className="ml-1 text-[10px] gradient-intelligence font-bold tracking-widest">AI</span>
                </div>
              </div>
              <p className="text-[var(--color-on-surface-variant)] text-[13px] leading-relaxed">
                AI-Driven Hyperlocal Resource Intelligence for Sustainable Communities & Social Welfare.
              </p>
            </div>

            {[
              { title: 'Platform', links: [{ label: 'Features', href: '#features' }, { label: 'Impact', href: '#impact' }] },
              { title: 'Community', links: [{ label: 'Volunteer', to: '/register' }, { label: 'Partner NGO', to: '/register' }, { label: 'CSR Partners', to: '/register' }] },
              { title: 'Legal', links: [{ label: 'Privacy Policy', href: '#' }, { label: 'Terms of Use', href: '#' }, { label: 'Contact Us', href: '#' }] },
            ].map(section => (
              <div key={section.title} className="flex flex-col">
                <h4 className="text-[var(--color-on-surface)] font-bold text-[13px] mb-5 tracking-tight">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map(link => (
                    <li key={link.label}>
                      {link.to
                        ? <Link to={link.to} className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] text-[13px] font-medium transition-colors">{link.label}</Link>
                        : <a href={link.href} className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] text-[13px] font-medium transition-colors">{link.label}</a>
                      }
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-[var(--color-outline-variant)]/40 text-center">
            <p className="label-text text-[var(--color-on-surface-variant)] text-[11px] font-medium tracking-wider">
              © 2026 CiviSphere AI. Built for Sustainable Communities & Social Welfare Ecosystems.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
