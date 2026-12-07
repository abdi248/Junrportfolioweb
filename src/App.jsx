
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import profileImage from './assets/profile.png'
import portfolioImage from './assets/portfolio.png'
import businessImage from './assets/business.png'
import {
  Sun, Moon, Menu, X, Code, Palette,
  Monitor, GraduationCap, Mail, Phone,
  MapPin, ArrowUpRight, MessageCircle
} from 'lucide-react'

function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const sections = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Education', '#education'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  const skillGroups = [
    {
      icon: <Code size={24} />,
      title: 'Website Development',
      description: 'Responsive, user-friendly websites designed for different goals and audiences.',
      topics: [
        'E-commerce websites',
        'Business and corporate websites',
        'Personal portfolio websites',
        'Landing pages',
        'Blogs and content websites',
        'Responsive design',
        'HTML5, CSS3 and JavaScript',
        'React and Tailwind CSS',
      ],
    },
    {
      icon: <Palette size={24} />,
      title: 'Graphic Design',
      description: 'Clear, engaging visuals for businesses, events and digital platforms.',
      topics: [
        'Logo design',
        'Brand identity',
        'Posters and flyers',
        'Brochures',
        'Social media graphics',
        'Business cards',
        'UI/UX design',
        'Digital and promotional artwork',
      ],
    },
  ]

  const theme = dark
    ? 'bg-slate-950 text-slate-100'
    : 'bg-stone-50 text-slate-900'

  const muted = dark ? 'text-slate-400' : 'text-slate-600'
  const panel = dark
    ? 'border-white/10 bg-white/[0.04]'
    : 'border-slate-200 bg-white shadow-sm'
  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: 'easeOut' },
      }

  return (
    <main className={`${theme} ambient-grid min-h-screen transition-colors duration-300`}>

      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b shadow-lg shadow-black/10 ${dark ? 'bg-slate-950/85 border-white/10' : 'bg-stone-50/90 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="text-xl font-extrabold tracking-tight text-amber-500">
            JNR<span className={dark ? 'text-white' : 'text-slate-900'}>.</span>
          </a>

          <div className="hidden md:flex gap-6">
            {sections.map(([name, link]) => (
              <a key={name} href={link}
                className="hover:text-amber-400 transition">
                {name}
              </a>
            ))}
          </div>

          <div className="flex gap-4 items-center">
            <button className="rounded-full p-2 transition hover:bg-amber-400/10" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <Sun className="text-amber-400" /> : <Moon />}
            </button>

            <button className="md:hidden rounded-full p-2 transition hover:bg-amber-400/10"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className={`md:hidden flex flex-col gap-5 px-6 pb-6 ${muted}`}>
            {sections.map(([name, link]) => (
              <a key={name} href={link}
                onClick={() => setMenuOpen(false)}>
                {name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden px-6 pt-28 pb-16">
        <div className="hero-glow absolute right-[-8rem] top-24 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="max-w-7xl w-full mx-auto grid md:grid-cols-2 gap-14 items-center">

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-kicker mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for creative opportunities
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.08] tracking-tight">
              Hello, I’m <span className="gradient-text">ABDI MOHAMED</span>
            </h1>

            <h2 className={`text-xl md:text-2xl mt-6 font-semibold ${muted}`}>
              Web Developer & Graphic Designer
            </h2>

            <p className={`${muted} mt-6 leading-8 max-w-xl`}>
              I am an Information Technology graduate passionate about
              creating modern websites, beautiful graphics and creative
              digital experiences.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#projects"
                className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 px-7 py-3 rounded-full font-bold hover:bg-amber-300 hover:-translate-y-0.5 transition">
                View My Work <ArrowUpRight className="inline" size={18} />
              </a>

              <a href="#contact"
                className={`border px-7 py-3 rounded-full hover:border-amber-400 hover:text-amber-500 transition ${dark ? 'border-white/20' : 'border-slate-300'}`}>
                Contact Me
              </a>
            </div>
            <div className={`mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm ${muted}`}>
              <span><strong className="text-amber-500">01</strong> Web development</span>
              <span><strong className="text-amber-500">02</strong> Visual design</span>
              <span><strong className="text-amber-500">03</strong> Brand identity</span>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="hero-orbit relative w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-amber-300 via-orange-500 to-fuchsia-600 p-[2px] shadow-2xl shadow-amber-500/10">
              <img
                src={profileImage}
                alt="Portrait of the portfolio owner"
                className="h-full w-full rounded-full object-cover object-[center_18%]"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-space px-6">
        <motion.div {...reveal} className="max-w-6xl mx-auto">
          <div className="section-heading mb-12">
            <p className="section-kicker">GET TO KNOW ME</p>
            <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
            <p className={`${muted} mt-4 leading-7`}>
              A little about the person behind the pixels.
            </p>
          </div>
          <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-8 items-stretch">
            <div className={`relative overflow-hidden rounded-3xl border p-8 md:p-10 ${panel}`}>
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl" />
              <div className="relative">
                <div className="mb-8 flex items-center gap-4">
                  <div className="rounded-2xl bg-amber-400/10 p-4 text-amber-500">
                    <Monitor size={30} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-500">IT Graduate</p>
                    <p className={`mt-1 text-sm ${muted}`}>Web development · Creative design</p>
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                  Curious by nature.<br />
                  <span className="gradient-text">Creative by design.</span>
                </h3>
                <p className={`${muted} mt-5 leading-8`}>
                I have completed a Diploma in Information Technology,
                specializing in Web Development. My interests include website
                development, graphic design, branding and digital literacy.
                I enjoy learning new technologies and creating digital solutions.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['Web Development', 'Graphic Design', 'Digital Literacy'].map(item => (
                    <span key={item} className="rounded-full border border-amber-400/25 bg-amber-400/5 px-3 py-1.5 text-xs font-medium text-amber-500">{item}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-4 content-center">
              {[
                ['01', 'Thoughtful design', 'Clear visuals that make a great first impression.'],
                ['02', 'Responsive builds', 'Experiences made to work across screen sizes.'],
                ['03', 'Always learning', 'Curious about tools that make the web better.'],
              ].map(([number, title, description]) => (
                <div key={number} className={`group flex gap-4 items-start rounded-2xl border p-5 transition-colors hover:border-amber-400/50 ${panel}`}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-xs font-bold text-amber-500">{number}</span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className={`${muted} mt-1 text-sm leading-6`}>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* EDUCATION */}
      <section id="education" className={`section-space px-6 ${dark ? 'bg-white/[0.025]' : 'bg-amber-100/50'}`}>
        <motion.div {...reveal} className="max-w-6xl mx-auto">
          <div className="section-heading mb-10">
            <p className="section-kicker">MY BACKGROUND</p>
            <h2 className="section-title">Education</h2>
          </div>
          <div className={`relative overflow-hidden rounded-3xl border p-8 md:p-10 ${panel}`}>
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl" />
            <div className="relative flex flex-col md:flex-row gap-6 md:items-center">
              <div className="w-fit rounded-2xl bg-amber-400/10 p-4">
                <GraduationCap className="text-amber-500" size={38} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold uppercase tracking-widest text-amber-500">Diploma</p>
                <h3 className="text-2xl md:text-3xl font-bold mt-2">
                  Information Technology
                </h3>
                <p className={`${muted} mt-2`}>
                  Specialization: Web Development
                </p>
                <p className={`${muted} mt-4 max-w-3xl leading-7`}>
                  Completed diploma studies with a focus on information
                  technology and web development.
                </p>
                <p className={`${muted} mt-3 text-sm`}>
                  Institution: Add your institution name
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <h3 className="text-xl font-bold">Certificates</h3>
            <p className={`${muted} mt-2`}>Additional training and certifications.</p>
            <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {['Graphic Design & Branding', 'Web Design', 'Digital Literacy'].map((certificate, index) => (
                <motion.div
                  key={certificate}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  transition={{ duration: 0.2 }}
                  className={`flex items-center gap-4 rounded-2xl border p-5 transition-colors hover:border-amber-400/50 ${panel}`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-sm font-bold text-amber-500">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="font-semibold">{certificate}</h4>
                    <p className={`${muted} mt-1 text-sm`}>Certificate</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section-space px-6">
        <motion.div {...reveal} className="max-w-6xl mx-auto">
          <div className="section-heading mb-10">
            <p className="section-kicker">WHAT I CAN DO</p>
            <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {skillGroups.map(({ icon, title, description, topics }) => (
              <motion.div
                key={title}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.2 }}
                className={`rounded-3xl border p-6 sm:p-8 ${panel}`}
              >
                <div className="mb-5 inline-flex rounded-2xl bg-amber-400/10 p-3 text-amber-500">
                  {icon}
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className={`${muted} mt-3 leading-7`}>{description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {topics.map(topic => (
                    <li
                      key={topic}
                      className="rounded-full border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-sm"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className={`section-space px-6 ${dark ? 'bg-white/[0.025]' : 'bg-amber-100/50'}`}>
        <motion.div {...reveal} className="max-w-6xl mx-auto">
          <div className="section-heading mb-10">
            <p className="section-kicker">WHAT I OFFER</p>
            <h2 className="section-title">My <span className="gradient-text">Services</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              [<Code size={30} />, 'Web Development', 'Building responsive and modern websites.'],
              [<Palette size={30} />, 'Graphic Design', 'Creating attractive graphics and visual content.'],
              [<Monitor size={30} />, 'Branding', 'Developing memorable visual identities.']
            ].map(([icon, title, description]) => (
              <motion.div key={title} whileHover={reduceMotion ? undefined : { y: -8 }}
                transition={{ duration: 0.25 }}
                className={`group rounded-3xl border p-8 transition-colors hover:border-amber-400/50 ${panel}`}>
                <div className="mb-6 inline-flex rounded-2xl bg-amber-400/10 p-4 text-amber-500 transition-transform group-hover:scale-110">{icon}</div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className={`${muted} leading-7`}>{description}</p>
                <div className="mt-7 h-px w-12 bg-amber-400/70 transition-all group-hover:w-20" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-space px-6">
        <motion.div {...reveal} className="max-w-6xl mx-auto">
          <div className="section-heading mb-10">
            <p className="section-kicker">MY WORK</p>
            <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              ['Portfolio Website', 'A personal website showcasing my skills.', portfolioImage],
              ['Business Website', 'A responsive website concept for a business.', businessImage],
              ['Brand Identity', 'A visual identity and graphic design concept.', null]
            ].map(([title, description, image], index) => (
              <motion.article key={title}
                whileHover={reduceMotion ? undefined : { y: -7 }}
                transition={{ duration: 0.25 }}
                className={`group overflow-hidden rounded-3xl border p-5 transition-colors hover:border-amber-400/60 ${panel}`}>
                <div className={`relative h-48 rounded-2xl overflow-hidden ${image ? 'bg-slate-900' : 'bg-gradient-to-br from-fuchsia-500 to-purple-800'} flex items-center justify-center`}>
                  {image ? (
                    <img
                      src={image}
                      alt={`${title} screenshot`}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_30%,white,transparent_35%)]" />
                      <div className="relative rounded-2xl border border-white/40 bg-white/15 p-5 backdrop-blur-sm transition-transform group-hover:scale-110">
                        <Palette size={44} className="text-white" />
                      </div>
                    </>
                  )}
                  <span className="absolute right-4 top-4 rounded-full bg-black/20 px-3 py-1 text-xs font-semibold tracking-widest text-white">0{index + 1}</span>
                </div>
                <div className="px-2 pt-6 pb-2">
                  <h3 className="text-xl font-bold mb-2">{title}</h3>
                  <p className={`${muted} leading-7`}>{description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-500">Concept project <ArrowUpRight size={16} /></span>
                </div>
              </motion.article>
            ))}
          </div>

          <p className={`${muted} mt-6 text-sm`}>
            Replace these sample projects with your actual work.
          </p>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={`section-space px-6 ${dark ? 'bg-white/[0.025]' : 'bg-amber-100/50'}`}>
        <div className="section-heading mx-auto mb-10 text-center">
          <p className="section-kicker">GET IN TOUCH</p>
          <h2 className="section-title">Reach Me <span className="gradient-text">Through</span></h2>
          <p className={`${muted} mt-4`}>Choose the best way to get in touch.</p>
        </div>
        <motion.div {...reveal} className={`relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] border ${panel}`}>
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="relative grid md:grid-cols-[1fr_0.85fr] gap-10 md:gap-16 p-7 sm:p-10 md:p-14">
            <div className="flex flex-col items-start justify-center">
              <p className="section-kicker">LET’S CONNECT</p>
              <h2 className="text-4xl md:text-5xl font-bold mt-4">
                Have a Project <span className="gradient-text">in Mind?</span>
              </h2>
              <p className={`${muted} mt-5 max-w-lg leading-7`}>
                I would love to hear about your ideas, discuss your goals, and explore how we can work together.
              </p>
              <a href="mailto:yourname@example.com"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-amber-400 px-6 py-3.5 font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-amber-300">
                <Mail size={19} />
                Send me an email
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="grid content-center gap-3">
              <h3 className="mb-1 text-sm font-bold uppercase tracking-[0.16em] text-amber-500">Contact details</h3>
              <a href="mailto:yourname@example.com"
                className={`group flex items-center gap-4 rounded-2xl border p-4 transition hover:border-amber-400/60 ${panel}`}>
                <span className="rounded-xl bg-amber-400/10 p-3 text-amber-500"><Mail size={20} /></span>
                <span className="min-w-0">
                  <span className={`block text-xs ${muted}`}>Email</span>
                  <span className="mt-1 block break-all font-semibold group-hover:text-amber-500">abdishkaru10@gmail.com</span>
                </span>
                <ArrowUpRight className={`ml-auto shrink-0 ${muted}`} size={18} />
              </a>
              <div className={`flex items-center gap-4 rounded-2xl border p-4 ${panel}`}>
                <span className="rounded-xl bg-amber-400/10 p-3 text-amber-500"><Phone size={20} /></span>
                <span>
                  <span className={`block text-xs ${muted}`}>Phone</span>
                  <span className="mt-1 block font-semibold">0111501533</span>
                </span>
              </div>
              <div className={`flex items-center gap-4 rounded-2xl border p-4 ${panel}`}>
                <span className="rounded-xl bg-amber-400/10 p-3 text-amber-500"><MapPin size={20} /></span>
                <span>
                  <span className={`block text-xs ${muted}`}>Location</span>
                  <span className="mt-1 block font-semibold">Kenya,mombasa</span>
                </span>
              </div>
              <a
                href="https://wa.me/+254111501533"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp (replace demo number)"
                title="Replace the demo number with your WhatsApp number"
                className={`group flex items-center gap-4 rounded-2xl border p-4 transition hover:border-emerald-500/50 ${panel}`}
              >
                <span className="rounded-xl bg-emerald-500/10 p-3 text-emerald-500">
                  <MessageCircle size={20} />
                </span>
                <span>
                  <span className={`block text-xs ${muted}`}>WhatsApp</span>
                  <span className="mt-1 block font-semibold group-hover:text-emerald-500">0111501533</span>
                </span>
                <ArrowUpRight className={`ml-auto shrink-0 ${muted}`} size={18} />
              </a>
              <a
                href="https://www.instagram.com/Karujunr/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram (replace demo username)"
                title="Replace the demo username with your Instagram profile"
                className={`group flex items-center gap-4 rounded-2xl border p-4 transition hover:border-fuchsia-500/50 ${panel}`}
              >
                <span className="rounded-xl bg-fuchsia-500/10 p-3 text-fuchsia-500">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span>
                  <span className={`block text-xs ${muted}`}>Instagram</span>
                  <span className="mt-1 block font-semibold group-hover:text-fuchsia-500">@karujunr</span>
                </span>
                <ArrowUpRight className={`ml-auto shrink-0 ${muted}`} size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className={`border-t ${dark ? 'border-white/10 bg-slate-950/70' : 'border-slate-200 bg-stone-50'}`}>
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid gap-10 md:grid-cols-[1fr_auto_auto] md:items-start">
            <div>
              <a href="#home" className="text-2xl font-extrabold tracking-tight text-amber-500">
                JNR<span className={dark ? 'text-white' : 'text-slate-900'}>.</span>
              </a>
              <p className={`${muted} mt-3 max-w-sm leading-7`}>
                Web developer and graphic designer creating thoughtful digital experiences.
              </p>
            </div>

            <div>
              <h2 className="font-bold">Explore</h2>
              <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
                {sections.map(([name, link]) => (
                  <a key={name} href={link} className={`${muted} text-sm transition hover:text-amber-500`}>
                    {name}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <h2 className="font-bold">Find me online</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="https://github.com/" target="_blank" rel="noreferrer"
                  className={`rounded-full border px-4 py-2 text-sm transition hover:border-amber-400/60 hover:text-amber-500 ${panel}`}>
                  GitHub
                </a>
                <a href="https://linkedin.com/" target="_blank" rel="noreferrer"
                  className={`rounded-full border px-4 py-2 text-sm transition hover:border-amber-400/60 hover:text-amber-500 ${panel}`}>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className={`mt-10 flex flex-col gap-3 border-t pt-5 text-sm sm:flex-row sm:items-center sm:justify-between ${dark ? 'border-white/10' : 'border-slate-200'}`}>
            <p className={muted}>© {new Date().getFullYear()} Abdi mohamed(KJnur). All rights reserved.</p>
            <a href="#home" className={`${muted} transition hover:text-amber-500`}>Back to top ↑</a>
          </div>
        </div>
      </footer>

    </main>
  )
}

export default App
