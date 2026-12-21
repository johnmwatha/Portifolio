import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  GitBranch,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react'
import './App.css'

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Certifications', 'certifications'],
  ['Services', 'services'],
  ['Contact', 'contact'],
] as const

const projects = [
  {
    title: 'MaizeIQ Kenya',
    category: 'AI & Agriculture',
    description:
      'An AI-powered agricultural market intelligence platform for understanding maize trends and forecasting future prices.',
    tech: ['Python', 'Flask', 'Pandas', 'Scikit-learn'],
    status: 'In development',
    liveUrl: undefined,
  },
  {
    title: 'NyumbaLink Kenya',
    category: 'Real Estate',
    description:
      'A modern property marketplace designed to connect Kenyan property seekers with verified landlords and agents.',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    status: 'Live demo',
    liveUrl: 'https://nyumbalink-jt49.vercel.app/',
  },
  {
    title: 'Jirani Market',
    category: 'E-commerce',
    description:
      'A multi-vendor marketplace connecting Kenyan sellers and customers with modern inventory and order experiences.',
    tech: ['React', 'TypeScript', 'Express', 'PostgreSQL'],
    status: 'Live demo',
    liveUrl: 'https://marketplace-seven-green.vercel.app/',
  },
]

const skillGroups = [
  { title: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Tailwind'] },
  { title: 'Backend', skills: ['Python', 'Flask', 'Node.js', 'Express', 'REST APIs'] },
  { title: 'Databases', skills: ['MySQL', 'PostgreSQL', 'SQLite', 'SQL Server'] },
  { title: 'AI & Data', skills: ['Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning'] },
]

function Navbar({ dark, toggleTheme }: { dark: boolean; toggleTheme: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label="John Mwatha home">
          <span>JM</span>
        </a>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle colour theme">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="button button-small nav-cv" href="/John_Mwatha_CV.pdf" target="_blank" rel="noreferrer" download>
            <Download size={16} /> CV
          </a>
          <button className="icon-button menu-button" type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <motion.div className="section-heading" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  )
}

function Portfolio() {
  const [dark, setDark] = useState(true)
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null)
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [formError, setFormError] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            document.querySelectorAll('.nav-links a').forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
            })
          }
        })
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 },
    )
    sections.forEach((section) => section && observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) return

    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env
    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setFormStatus('error')
      setFormError('The contact form is not configured yet. Please email me directly at johnmwatha005@gmail.com.')
      return
    }

    setFormStatus('sending')
    setFormError('')
    try {
      await emailjs.sendForm(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: VITE_EMAILJS_PUBLIC_KEY },
      )
      setFormStatus('success')
      form.reset()
    } catch (error) {
      console.error('EmailJS contact form submission failed:', error)
      setFormStatus('error')
      setFormError('Your message could not be sent. Please try again or email johnmwatha005@gmail.com directly.')
    }
  }

  return (
    <div className="site-shell">
      <Navbar dark={dark} toggleTheme={() => setDark((value) => !value)} />

      <main>
        <section className="hero section" id="home">
          <div className="hero-grid container">
            <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="availability"><span /> Available for opportunities</div>
              <p className="hero-kicker">Hello, I'm John Mwatha.</p>
              <h1>Building digital experiences that <span>make a difference.</span></h1>
              <p className="hero-text">I transform ideas into practical digital solutions through modern web development, software engineering and artificial intelligence.</p>
              <div className="hero-actions">
                <a className="button" href="#projects">Explore my projects <ArrowRight size={17} /></a>
                <a className="button button-secondary" href="/John_Mwatha_CV.pdf" target="_blank" rel="noreferrer" download><Download size={17} /> Download CV</a>
              </div>
              <div className="social-row">
                <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><GitBranch size={20} /></a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={20} /></a>
                <a href="mailto:johnmwatha005@gmail.com" aria-label="Email"><Mail size={20} /></a>
              </div>
            </motion.div>

            <motion.div className="portrait-wrap" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
              <div className="portrait-glow" />
              <div className="portrait">
                <img className="portrait-image" src="/mypic.jpeg" alt="John Mwatha" />
              </div>
              <div className="float-card float-card-top"><Code2 size={18} /><span>Clean code</span></div>
              <div className="float-card float-card-bottom"><Award size={18} /><span>Problem solver</span></div>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><ChevronDown size={20} /></a>
        </section>

        <section className="section" id="about">
          <div className="container">
            <SectionHeading eyebrow="About me" title="Turning ideas into dependable digital solutions." />
            <div className="about-grid">
              <motion.div className="about-copy" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <p>I am a Computer Science graduate passionate about building modern digital solutions that solve real-world problems. I enjoy developing responsive web applications, exploring artificial intelligence and creating practical software systems that improve how people work, communicate and access information.</p>
                <blockquote>“I believe technology should solve practical problems, simplify processes and create meaningful opportunities. My focus is continuous learning, maintainable code and meaningful value.”</blockquote>
              </motion.div>
              <div className="highlight-grid">
                {[
                  [GraduationCap, 'Computer Science', 'Graduate'],
                  [Code2, 'Web Development', 'Modern interfaces'],
                  [Search, 'AI & Machine Learning', 'Data-driven solutions'],
                  [BriefcaseBusiness, 'Software Projects', 'Purpose-built products'],
                ].map(([Icon, title, text]) => (
                  <motion.div className="highlight-card" key={String(title)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <Icon size={22} />
                    <div><strong>{String(title)}</strong><span>{String(text)}</span></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="skills">
          <div className="container">
            <SectionHeading eyebrow="Technical skills" title="A practical toolkit for modern software." text="Organized around technologies I use to build complete, maintainable experiences." />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} viewport={{ once: true }}>
                  <div className="skill-number">0{index + 1}</div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <SectionHeading eyebrow="Featured projects" title="Selected work and active builds." text="Project links and live demos are added only when available." />
            <div className="project-grid">
              {projects.map((project, index) => (
                <motion.article className="project-card" key={project.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} viewport={{ once: true }}>
                  <div className={`project-visual visual-${index + 1}`}>
                    {index === 0 ? (
                      <div className="app-preview maize-preview" aria-label="MaizeIQ Kenya dashboard preview">
                        <div className="preview-sidebar"><span /><span /><span /><span /></div>
                        <div className="preview-main">
                          <div className="preview-top"><strong>MaizeIQ</strong><i /></div>
                          <div className="preview-chart">
                            <span>Market price</span>
                            <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
                          </div>
                          <div className="preview-cards"><span /><span /></div>
                        </div>
                      </div>
                    ) : index === 1 ? (
                      <div className="app-preview property-preview" aria-label="NyumbaLink property marketplace preview">
                        <div className="preview-top"><strong>NyumbaLink</strong><i /></div>
                        <div className="property-search"><Search size={10} /><span>Search by location</span></div>
                        <div className="property-cards">
                          <div><i /><span /><span /></div>
                          <div><i /><span /><span /></div>
                          <div><i /><span /><span /></div>
                        </div>
                      </div>
                    ) : (
                      <div className="app-preview market-preview" aria-label="Jirani Market e-commerce preview">
                        <div className="preview-top"><strong>Jirani Market</strong><i /></div>
                        <div className="market-banner"><span>Market essentials</span><i /></div>
                        <div className="market-products">
                          <div><i /><span /><b /></div>
                          <div><i /><span /><b /></div>
                          <div><i /><span /><b /></div>
                        </div>
                      </div>
                    )}
                    <span className="project-status">{project.status}</span>
                  </div>
                  <div className="project-body">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tech">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
                    <div className="project-actions">
                      <button type="button" className="text-link" onClick={() => setSelectedProject(project)}>View project <ArrowRight size={16} /></button>
                      {project.liveUrl && (
                        <a className="text-link live-link" href={project.liveUrl} target="_blank" rel="noreferrer">Visit live demo <ExternalLink size={16} /></a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="experience">
          <div className="container narrow">
            <SectionHeading eyebrow="Experience" title="Career journey." text="Genuine academic and personal projects are presented separately from professional employment." />
            <div className="timeline">
              <motion.article initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="timeline-dot" />
                <span className="timeline-date">Current</span>
                <h3>Independent Software Projects</h3>
                <h4>Personal Developer Portfolio</h4>
                <p>Developing practical applications using React, TypeScript, Python and database technologies, with a focus on maintainable code and real-world usefulness.</p>
              </motion.article>
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container">
            <SectionHeading eyebrow="Education" title="Academic foundation." />
            <motion.div className="education-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="education-icon"><GraduationCap size={28} /></div>
              <div><span>Karatina University</span><h3>Bachelor of Science in Computer Science</h3><p>Computer Science Graduate</p></div>
            </motion.div>
          </div>
        </section>

        <section className="section section-tinted" id="certifications">
          <div className="container narrow">
            <SectionHeading eyebrow="Certifications" title="Learning in progress." text="Verified certificates and achievements will be added here as they become available." />
            <div className="empty-state"><Award size={28} /><p>No certificates published yet.</p></div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <SectionHeading eyebrow="Services" title="How I can help." />
            <div className="services-grid">
              {[
                ['01', 'Website Development', 'Responsive, accessible websites for individuals and businesses.'],
                ['02', 'React Development', 'Interactive and maintainable frontend applications.'],
                ['03', 'E-commerce Development', 'Product catalogues and customer-friendly shopping experiences.'],
                ['04', 'Business Systems', 'Custom digital solutions for small business workflows.'],
                ['05', 'Database Development', 'Practical database design, queries and data management.'],
                ['06', 'AI & Data Solutions', 'Data analysis and practical machine learning applications.'],
              ].map(([number, title, text]) => (
                <motion.article className="service-card" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <span>{number}</span><h3>{title}</h3><p>{text}</p><a href="#contact" className="text-link">Enquire <ArrowRight size={16} /></a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-copy">
                <span className="eyebrow">Get in touch</span>
                <h2>Have a project in mind? <span>Let's build something great.</span></h2>
                <p>Share an idea, opportunity or challenge. I am always open to meaningful conversations.</p>
                <a className="contact-detail" href="mailto:johnmwatha005@gmail.com"><Mail size={20} /><div><span>Email</span><strong>johnmwatha005@gmail.com</strong></div></a>
                <a className="contact-detail" href="https://github.com/" target="_blank" rel="noreferrer"><GitBranch size={20} /><div><span>GitHub</span><strong>View profile</strong></div></a>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>Full name<input name="from_name" required placeholder="Your name" /></label>
                  <label>Email address<input name="reply_to" type="email" required placeholder="you@example.com" /></label>
                </div>
                <label>Subject<input name="subject" required placeholder="Project or opportunity" /></label>
                <label>Message<textarea name="message" required rows={5} placeholder="Tell me about your project..." /></label>
                <button className="button" type="submit" disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? 'Sending...' : 'Send message'} <ArrowRight size={17} />
                </button>
                {formStatus === 'success' && <p className="form-message success" role="status"><Check size={16} /> Thanks — your message has been sent.</p>}
                {formStatus === 'error' && <p className="form-message" role="alert">{formError}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner"><a className="brand" href="#home"><span>JM</span></a><p>© {new Date().getFullYear()} John Mwatha</p><a href="#home" className="back-top">Back to top <ArrowRight size={15} /></a></div>
      </footer>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedProject(null)}>
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={20} /></button>
            <span className="project-category">{selectedProject.category}</span>
            <h2 id="project-modal-title">{selectedProject.title}</h2>
            <p>{selectedProject.description}</p>
            <h3>Technologies</h3>
            <div className="project-tech">{selectedProject.tech.map((item) => <span key={item}>{item}</span>)}</div>
            {selectedProject.liveUrl ? (
              <a className="button modal-live-button" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">Visit live demo <ExternalLink size={16} /></a>
            ) : (
              <div className="modal-status"><span /> Project status: {selectedProject.status}. Repository and demo links will appear when approved and available.</div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  )
}

function NotFound() {
  return (
    <main className="not-found"><span>404</span><h1>Page not found</h1><p>The page you're looking for doesn't exist.</p><NavLink className="button" to="/">Return home</NavLink></main>
  )
}

function ScrollToHash() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [location])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
