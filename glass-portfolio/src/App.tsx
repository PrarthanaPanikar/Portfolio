import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, BrainCircuit, Database, Cpu, ExternalLink, Sparkles, MapPin, GraduationCap, Award, BriefcaseBusiness } from "lucide-react";

const github = "https://github.com/PrarthanaPanikar";
const linkedin = "https://www.linkedin.com/in/prarthana-panikar-930983370";
const email = "mailto:prarthanapanikar@gmail.com";

const projects = [
  { name: "DocuVerify AI", type: "AI · Computer Vision · Backend", description: "Document verification workflow for PAN and Aadhaar using a YOLO classification model, OCR extraction and rule-based validation with accept, reject or manual-review outcomes.", stack: ["Python", "YOLO", "EasyOCR", "FastAPI"], href: "https://github.com/PrarthanaPanikar/DocuVerify-AI", number: "01", featured: true },
  { name: "Friday — Local AI Knowledge Assistant", type: "RAG · AI Agents", description: "A local knowledge assistant combining document ingestion, retrieval-augmented generation and agent workflows for grounded answers with source attribution.", stack: ["Python", "AgentScope", "Ollama", "ChromaDB"], href: "https://github.com/PrarthanaPanikar/Friday-Your-Local-AI-Knowledge-Assistant", number: "02", featured: true },
  { name: "Drone Traffic Surveillance", type: "Computer Vision · Smart Mobility", description: "Drone-based traffic monitoring using object detection and multi-object tracking for vehicle counting, speed estimation and congestion analysis. Top 20 overall and Top 3 in Transportation at Smart Kopargaon Hackathon 2026.", stack: ["YOLOv8", "ByteTrack", "Python", "JavaScript"], href: "https://github.com/PrarthanaPanikar/Drone-Based-Smart-Traffic-Surveillance-System", number: "03", featured: true },
  { name: "Network Topology Visualization", type: "Full Stack · Graphs", description: "Interactive network graph exploration with a Python graph-processing backend and a modern TypeScript frontend.", stack: ["React", "TypeScript", "FastAPI", "NetworkX"], href: "https://github.com/PrarthanaPanikar/Network-Topology-Visualization", number: "04", featured: true },
  { name: "AI Medical Image Analysis", type: "Deep Learning · Healthcare", description: "Medical-image classification project exploring AI-assisted analysis of X-rays and other medical imaging data.", stack: ["Python", "PyTorch", "Flask"], href: "https://github.com/PrarthanaPanikar/AI-Powered-Medical-Image-Analysis-System", number: "05" },
  { name: "SmartYatra", type: "Smart Mobility · Full Stack", description: "A public transport and farmer cargo-sharing concept with real-time GPS tracking.", stack: ["JavaScript", "Maps", "Web"], href: "https://github.com/PrarthanaPanikar/Smart-Yatra", number: "06" }
];

const skillGroups = [
  { icon: BrainCircuit, title: "AI / Machine Learning", items: ["Python", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "YOLO", "OpenCV", "RAG"] },
  { icon: Code2, title: "Development", items: ["Java", "C", "C++", "React", "TypeScript", "FastAPI", "Flask", "Tailwind CSS"] },
  { icon: Database, title: "Data & Tools", items: ["MySQL", "MongoDB", "ChromaDB", "Git", "GitHub", "Ollama", "REST APIs"] },
  { icon: Cpu, title: "Systems & Emerging Tech", items: ["Solidity", "Blockchain", "Verilog HDL", "IoT", "NetworkX", "Linux"] }
];

const fade = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = ["About", "Projects", "Skills", "Journey", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return <div className="relative min-h-screen overflow-hidden bg-[#080914] text-[#f4f4fb]">
    <div className="pointer-events-none fixed inset-0 grid-bg opacity-70" />
    <div className="pointer-events-none absolute -top-48 left-[18%] h-[520px] w-[520px] rounded-full bg-violet-600/15 blur-[130px]" />
    <div className="pointer-events-none absolute right-[-160px] top-[650px] h-[460px] w-[460px] rounded-full bg-cyan-500/10 blur-[130px]" />

    <header className="section relative z-20 flex items-center justify-between py-6">
      <a href="#home" className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-300/25 bg-violet-400/10 text-sm font-extrabold text-violet-200">PP</span>
        <span className="font-bold tracking-tight">prarthana<span className="text-violet-300">.dev</span></span>
      </a>
      <nav className="hidden items-center gap-8 md:flex">
        {nav.map(item => <a key={item} className="soft-link text-sm text-white/65" href={`#${item.toLowerCase()}`}>{item}</a>)}
        <a href={github} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-violet-300/50 hover:text-violet-200">GitHub <ArrowUpRight className="ml-1 inline" size={14} /></a>
      </nav>
      <button aria-label="Toggle navigation" className="rounded-lg border border-white/15 p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
    </header>
    {menuOpen && <div className="section relative z-30 mb-4 grid gap-1 rounded-2xl glass p-3 md:hidden">{nav.map(item => <a key={item} onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm text-white/75 hover:bg-white/5" href={`#${item.toLowerCase()}`}>{item}</a>)}</div>}

    <main className="relative z-10">
      <section id="home" className="section flex min-h-[78vh] flex-col justify-center pb-24 pt-16">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .12 } } }}>
          <motion.div variants={fade} className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[.06] px-4 py-2 text-xs text-emerald-200"><span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_#6ee7b7]" /> Computer Science Engineering · Building & learning</motion.div>
          <motion.p variants={fade} className="section-label mb-5">Hello, I'm</motion.p>
          <motion.h1 variants={fade} className="max-w-5xl text-5xl font-extrabold leading-[1.04] tracking-[-.065em] sm:text-7xl lg:text-[100px]">Prarthana <span className="gradient-text">Panikar.</span></motion.h1>
          <motion.p variants={fade} className="mt-7 max-w-2xl text-lg leading-8 text-white/60 sm:text-xl">I build at the intersection of <span className="text-violet-200">AI/ML</span>, software engineering and intelligent systems — turning ideas into practical projects.</motion.p>
          <motion.div variants={fade} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-violet-300 px-6 py-3 text-sm font-bold text-[#100d20] transition hover:bg-violet-200">Explore my work <ArrowUpRight className="ml-2 inline" size={16}/></a>
            <a href={email} className="rounded-full border border-white/15 bg-white/[.04] px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-violet-300/40">Get in touch <Mail className="ml-2 inline" size={15}/></a>
          </motion.div>
        </motion.div>
        <div className="mt-16 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {[["01","AI / ML"],["02","Full Stack"],["03","Computer Vision"],["04","Blockchain"]].map(([n,t]) => <div key={n} className="glass rounded-2xl p-4"><span className="mono text-xs text-violet-300">{n}</span><p className="mt-2 text-sm font-semibold text-white/80">{t}</p></div>)}
        </div>
        <a href="#about" className="absolute bottom-7 right-0 hidden items-center gap-2 text-xs text-white/40 md:flex">Scroll to explore <ArrowDownRight size={16}/></a>
      </section>

      <section id="about" className="section scroll-mt-20 py-24">
        <p className="section-label">01 / About</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} className="glass glow rounded-3xl p-7 sm:p-10">
            <Sparkles className="mb-6 text-violet-300" size={25}/>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Curious mind. <span className="gradient-text">Builder's mindset.</span></h2>
            <p className="mt-6 leading-8 text-white/60">I'm a B.Tech Computer Science Engineering student at SNJB's K. B. Jain College of Engineering, interested in building useful software and exploring how intelligent systems can solve real-world problems.</p>
            <p className="mt-4 leading-8 text-white/60">My work spans machine learning, retrieval-augmented generation, computer vision, full-stack applications, blockchain and digital systems. I learn by building, testing and iterating — and I enjoy turning complex concepts into working prototypes.</p>
          </motion.div>
          <div className="grid gap-3">
            <div className="glass rounded-3xl p-6"><GraduationCap className="mb-4 text-cyan-200" size={23}/><p className="text-sm text-white/45">Education</p><h3 className="mt-1 font-bold">B.Tech · Computer Science</h3><p className="mt-1 text-sm text-white/55">SNJB K. B. Jain College of Engineering</p></div>
            <div className="glass rounded-3xl p-6"><MapPin className="mb-4 text-violet-200" size={23}/><p className="text-sm text-white/45">Based in</p><h3 className="mt-1 font-bold">India</h3><p className="mt-1 text-sm text-white/55">Open to learning and collaboration</p></div>
            <div className="glass rounded-3xl p-6"><BriefcaseBusiness className="mb-4 text-emerald-200" size={23}/><p className="text-sm text-white/45">Current experience</p><h3 className="mt-1 font-bold">AI / ML Internship</h3><p className="mt-1 text-sm text-white/55">National Informatics Centre (NIC), Odisha</p></div>
          </div>
        </div>
      </section>

      <section id="projects" className="section scroll-mt-20 py-24">
        <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="section-label">02 / Selected work</p><h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Things I've <span className="gradient-text">built.</span></h2></div><a className="soft-link text-sm text-violet-200" href={github} target="_blank" rel="noreferrer">All repositories <ExternalLink className="ml-1 inline" size={14}/></a></div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {projects.map((project, i) => <motion.article key={project.name} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} variants={fade} transition={{ delay: i * .04 }} className={`project-card glass rounded-3xl p-6 sm:p-7 ${project.featured ? "md:min-h-[300px]" : ""}`}>
            <div className="flex items-start justify-between"><span className="mono text-xs text-violet-300">{project.number} / 06</span><a aria-label={`Open ${project.name} repository`} href={project.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-2 text-white/55 hover:text-violet-200"><ArrowUpRight size={17}/></a></div>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[.13em] text-cyan-200/75">{project.type}</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">{project.name}</h3>
            <p className="mt-3 min-h-[76px] text-sm leading-7 text-white/55">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">{project.stack.map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/[.035] px-3 py-1.5 text-[11px] text-white/65">{tag}</span>)}</div>
          </motion.article>)}
        </div>
      </section>

      <section id="skills" className="section scroll-mt-20 py-24">
        <p className="section-label">03 / Toolkit</p><h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Technologies I <span className="gradient-text">work with.</span></h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {skillGroups.map(({ icon: Icon, title, items }) => <div key={title} className="glass rounded-3xl p-6"><Icon className="text-violet-300" size={24}/><h3 className="mt-5 text-lg font-bold">{title}</h3><div className="mt-4 flex flex-wrap gap-2">{items.map(item => <span key={item} className="rounded-lg bg-white/[.055] px-3 py-2 text-xs text-white/65">{item}</span>)}</div></div>)}
        </div>
      </section>

      <section id="journey" className="section scroll-mt-20 py-24">
        <p className="section-label">04 / Journey</p><h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Milestones & <span className="gradient-text">momentum.</span></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="glass rounded-3xl p-7"><Award className="text-amber-200" size={25}/><p className="mono mt-5 text-xs text-amber-200/80">2026 · HACKATHON</p><h3 className="mt-2 text-xl font-bold">Smart Kopargaon Hackathon</h3><p className="mt-3 text-sm leading-7 text-white/55">Top 20 teams overall and Top 3 in the Transportation domain with a drone-based smart traffic surveillance project.</p></div>
          <div className="glass rounded-3xl p-7"><BriefcaseBusiness className="text-emerald-200" size={25}/><p className="mono mt-5 text-xs text-emerald-200/80">2026 · INTERNSHIP</p><h3 className="mt-2 text-xl font-bold">National Informatics Centre</h3><p className="mt-3 text-sm leading-7 text-white/55">Digital India Internship Programme · AI & Machine Learning · Odisha.</p></div>
        </div>
        <p className="mt-5 text-xs leading-6 text-white/35">Certifications and additional project details can be added as verified links and credential records are collected.</p>
      </section>

      <section id="contact" className="section scroll-mt-20 pb-28 pt-24">
        <div className="glass glow relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-[90px]"/>
          <p className="section-label">05 / Contact</p><h2 className="relative mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">Have an idea? Let's <span className="gradient-text">build something.</span></h2>
          <p className="relative mt-5 max-w-xl text-sm leading-7 text-white/55">I'm always interested in learning, exchanging ideas and collaborating on meaningful technology projects.</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <a href={email} className="rounded-full bg-violet-300 px-6 py-3 text-sm font-bold text-[#100d20] hover:bg-violet-200"><Mail className="mr-2 inline" size={15}/> Email me</a>
            <a href={linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold hover:border-violet-300/40"><Linkedin className="mr-2 inline" size={15}/> LinkedIn</a>
            <a href={github} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold hover:border-violet-300/40"><Github className="mr-2 inline" size={15}/> GitHub</a>
          </div>
        </div>
      </section>
    </main>
    <footer className="relative z-10 border-t border-white/[.07] py-7"><div className="section flex flex-col justify-between gap-3 text-xs text-white/35 sm:flex-row"><span>© {new Date().getFullYear()} Prarthana Panikar</span><span className="mono">Designed with curiosity · Built with React</span></div></footer>
  </div>;
}

export default App;