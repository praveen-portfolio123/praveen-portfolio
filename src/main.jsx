import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, Download, Mail, MapPin, Phone, Linkedin, Github,
  Code2, Cpu, GraduationCap, BriefcaseBusiness, UserRound, Zap,
  Menu, X, ChevronRight, ExternalLink, Sparkles, BatteryCharging,
  RadioTower, Waves, Lightbulb, CarFront, FileText
} from "lucide-react";
import "./style.css";

const profile = {
  name: "Praveen K",
  role: "Electronics & Communication Engineer",
  focus: "EV Systems Enthusiast",
  location: "Paramakudi, Ramanathapuram, Tamil Nadu",
  phone: "+91 97512 23484",
  email: "praveenkannanh@gmail.com",
  linkedin: "https://linkedin.com/in/praveen-k-7174b7329",
  summary: "Electronics and Communication Engineering graduate with hands-on project experience in IoT-based embedded systems, including a final-year project on landslide monitoring. Completed a one-month Advanced EV Training Program at GTT Foundation, covering motor sizing and battery calculations. Seeking an entry-level opportunity in the EV or electronics industry."
};

const projects = [
  {
    number: "01",
    title: "IoT-Based Landslide Monitoring System",
    type: "Final Year Major Project",
    description: "Developed a real-time landslide detection and early-warning system using NodeMCU ESP8266 with soil moisture, vibration, rain, MPU-6050, DHT11 and ultrasonic sensors.",
    detail: "Integrated sensor data with ThingSpeak and Blynk platforms for live monitoring and remote alerts.",
    icon: RadioTower,
    tags: ["NodeMCU ESP8266", "IoT Sensors", "ThingSpeak", "Blynk"]
  },
  {
    number: "02",
    title: "RFID-Based Attendance System",
    type: "Mini Project · C Programming",
    description: "Designed a contactless attendance system to automatically scan and record attendance using individually assigned RFID tags.",
    detail: "The concept focuses on simplifying attendance capture through RFID identification.",
    icon: Waves,
    tags: ["RFID", "C Programming", "Automation"]
  },
  {
    number: "03",
    title: "IoT-Based Traffic Light Control System",
    type: "Mini Project · C Programming",
    description: "Built a system using real-time IoT sensor data to dynamically adjust traffic signal timings and optimize traffic flow.",
    detail: "Explored how connected sensors can support responsive traffic management.",
    icon: Lightbulb,
    tags: ["IoT", "C Programming", "Smart Traffic"]
  }
];

const skills = [
  { name: "Python", note: "Basics", icon: Code2 },
  { name: "Microsoft Excel", note: "Tools & Software", icon: FileText },
  { name: "EV Technology", note: "Motor sizing & battery calculations", icon: BatteryCharging },
  { name: "IoT & Embedded Systems", note: "Academic project experience", icon: Cpu }
];

function App() {
  const [showIntro, setShowIntro] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mascotCompact, setMascotCompact] = useState(false);
  const [mascotMessage, setMascotMessage] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(true), 650);
    const onScroll = () => setMascotCompact(window.scrollY > 180);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const closeIntro = () => setShowIntro(false);
  const navItems = [
    ["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"],
    ["Education", "#education"], ["Training", "#training"], ["Contact", "#contact"]
  ];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Praveen K home">
          <span className="brand-mark">P<span>.</span></span>
          <span><strong>Praveen K</strong><small>Engineer · EV Enthusiast</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMobileOpen(v => !v)} aria-label="Toggle menu">
          {mobileOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={16}/></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot"/> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
            <h1>Hi, I'm <span>Praveen K.</span></h1>
            <h2>{profile.role}<br/><em>{profile.focus}</em></h2>
            <p className="hero-description">Curious about connected technology, embedded systems and cleaner mobility. I enjoy turning engineering ideas into practical solutions.</p>
            <div className="hero-actions">
              <a className="button button-red" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-outline" href="#about">About me <UserRound size={17}/></a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15}/>{profile.location}</span>
              <span><Mail size={15}/>{profile.email}</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="portrait-halo"/>
            <div className="portrait-frame">
              <img src="/assets/praveen.jpg" alt="Portrait of Praveen K"/>
            </div>
            <div className="floating-chip chip-top"><Cpu size={17}/> IoT & Embedded</div>
            <div className="floating-chip chip-bottom"><Zap size={17}/> EV Technology</div>
            <div className="visual-caption"><span>01 / ENGINEER</span><strong>Dream. Code. Innovate.</strong></div>
          </div>
        </section>

        <section className="stats section-wrap" aria-label="Profile highlights">
          <div><strong>03</strong><span>Academic projects</span></div>
          <div><strong>01</strong><span>Month EV training</span></div>
          <div><strong>2022–26</strong><span>Engineering</span></div>
          <div><strong>IoT + EV</strong><span>Areas of interest</span></div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading"><div><span className="section-kicker">A LITTLE INTRODUCTION</span><h2>About <span>me</span></h2></div><span className="heading-mark">01</span></div>
          <div className="about-card">
            <div className="about-icon"><UserRound size={27}/></div>
            <div><h3>Engineering with curiosity</h3><p>{profile.summary}</p></div>
            <div className="about-side-note"><Sparkles size={18}/><span>Learning, building<br/>and growing every day.</span></div>
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <div className="section-heading"><div><span className="section-kicker">THINGS I'VE WORKED ON</span><h2>Featured <span>projects</span></h2></div><span className="heading-mark">02</span></div>
          <div className="project-grid">
            {projects.map((project) => {
              const Icon = project.icon;
              return <motion.article className="project-card" key={project.number} whileHover={{ y: -6 }} transition={{ duration: .2 }}>
                <div className="project-top"><span>{project.number} / PROJECT</span><div className="project-icon"><Icon size={23}/></div></div>
                <h3>{project.title}</h3><span className="project-type">{project.type}</span>
                <p>{project.description}</p>
                <button className="text-link" onClick={() => setActiveProject(project)}>View project details <ArrowUpRight size={16}/></button>
              </motion.article>;
            })}
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <div className="section-heading"><div><span className="section-kicker">TOOLS & KNOWLEDGE</span><h2>My <span>skills</span></h2></div><span className="heading-mark">03</span></div>
          <div className="skill-grid">
            {skills.map(({name,note,icon:Icon}) => <div className="skill-card" key={name}><div className="skill-icon"><Icon size={22}/></div><div><strong>{name}</strong><span>{note}</span></div><ChevronRight size={17} className="skill-arrow"/></div>)}
          </div>
          <p className="small-note">Skills are listed as described in my resume; project technologies are shown within the relevant project cards.</p>
        </section>

        <section className="content-section section-wrap" id="education">
          <div className="section-heading"><div><span className="section-kicker">MY ACADEMIC JOURNEY</span><h2>Education <span>& training</span></h2></div><span className="heading-mark">04</span></div>
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-year">2022 — 2026</span><div><h3>B.E. Electronics and Communication Engineering</h3><p>Easa College of Engineering and Technology, Coimbatore</p><span className="result-pill">CGPA · 7.48 / 10</span></div></div>
            <div className="timeline-item"><span className="timeline-year">2021 — 2022</span><div><h3>Higher Secondary Certificate</h3><p>Computer Science & Mathematics · Ayira Vaisiya Higher Secondary School, Paramakudi</p><span className="result-pill">60%</span></div></div>
            <div className="timeline-item"><span className="timeline-year">2019 — 2020</span><div><h3>Secondary School Leaving Certificate</h3><p>Ayira Vaisiya Higher Secondary School, Paramakudi</p><span className="result-pill">60%</span></div></div>
          </div>
        </section>

        <section className="content-section section-wrap" id="training">
          <div className="section-heading"><div><span className="section-kicker">CONTINUOUS LEARNING</span><h2>Training & <span>workshops</span></h2></div><span className="heading-mark">05</span></div>
          <div className="training-grid">
            <div className="training-card"><BatteryCharging/><div><h3>Advanced EV Training Program</h3><p>GTT Foundation · 1 month</p><span>Motor sizing and battery calculations</span></div></div>
            <div className="training-card"><CarFront/><div><h3>Workshop on E-Mobility with IoT</h3><p>Novitech</p><span>Exposure to e-mobility and connected technology</span></div></div>
            <div className="training-card"><BriefcaseBusiness/><div><h3>Project Expo 2024</h3><p>Project presentation</p><span>Presented an E-Mobility with IoT project</span></div></div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div><span className="section-kicker">HAVE AN OPPORTUNITY?</span><h2>Let's build something<br/><span>meaningful.</span></h2><p>I'm looking for an entry-level opportunity in the EV or electronics industry. Let's connect.</p></div>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}><Mail size={18}/>{profile.email}<ArrowUpRight size={16}/></a>
              <a href={`tel:${profile.phone.replaceAll(" ","")}`}><Phone size={18}/>{profile.phone}<ArrowUpRight size={16}/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn profile<ExternalLink size={16}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">P<span>.</span></span><span><strong>Praveen K</strong><small>Engineer · EV Enthusiast</small></span></a><p>Designed with curiosity and built with care. © {new Date().getFullYear()} Praveen K</p><a href="#home" className="back-top">Back to top ↑</a></footer>
      <div className="bottom-glow"/>

      <motion.div
        className={`floating-mascot ${mascotCompact ? "is-compact" : ""}`}
        initial={{ opacity: 0, y: 35, scale: .8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 16 }}
      >
        <AnimatePresence>
          {(mascotMessage || !mascotCompact) && <motion.div className="mascot-speech" initial={{ opacity: 0, y: 8, scale: .9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: .9 }}>
            {mascotCompact ? "Need a hand? Let's talk!" : "Hello! Welcome to my portfolio! 👋"}
          </motion.div>}
        </AnimatePresence>
        <motion.button className="mascot-button" onClick={() => setMascotMessage(v => !v)} aria-label="Say hello" whileHover={{ y: -7, rotate: -3 }} whileTap={{ scale: .94 }}>
          <img src="/assets/praveen-mascot.png" alt="Praveen cartoon mascot waving" />
          <span className="mascot-chest-logo">P.</span>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {showIntro && <motion.div className="intro-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={closeIntro}>
          <motion.div className="intro-modal" role="dialog" aria-modal="true" aria-labelledby="intro-title" initial={{opacity:0, y:42, scale:.88}} animate={{opacity:1, y:0, scale:1}} exit={{opacity:0, y:22, scale:.94}} transition={{type:"spring", stiffness:170, damping:19}} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeIntro} aria-label="Close greeting"><X size={19}/></button>
            <div className="modal-photo-wrap mascot-modal-art"><div className="modal-ring"/><img src="/assets/praveen-mascot.png" alt="Cartoon mascot of Praveen K"/><span className="hoodie-logo">P.</span></div>
            <div className="modal-copy">
              <span className="modal-eyebrow"><span className="pulse-dot"/> WELCOME TO MY PORTFOLIO</span>
              <h2 id="intro-title">Hi, I'm <span>Praveen!</span></h2>
              <p className="modal-role">Electronics & Communication Engineer</p>
              <p className="modal-text">An enthusiast exploring IoT, embedded systems and electric vehicle technology. Glad you're here — take a look around!</p>
              <button className="button button-red" onClick={closeIntro}>Explore my portfolio <ArrowUpRight size={17}/></button>
            </div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>

      <AnimatePresence>
        {activeProject && <motion.div className="project-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setActiveProject(null)}>
          <motion.div className="project-modal" initial={{opacity:0,y:25,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:15}} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project"><X size={19}/></button>
            <span className="section-kicker">{activeProject.number} / {activeProject.type}</span><h2>{activeProject.title}</h2><p>{activeProject.description}</p><p>{activeProject.detail}</p>
            <div className="tag-row">{activeProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);