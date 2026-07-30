import { motion } from 'framer-motion'
import { ArrowUpRight, Bot, Sparkles } from 'lucide-react'
import logo from '../assets/logo.png'
import githubIcon from '../assets/github.svg'
import linkedinIcon from '../assets/linkedin.avif'

const team = [
  { name: 'Nada Gamal', url: 'https://www.linkedin.com/in/nada-gamal8/' },
  { name: 'Zinab Mohamed', url: 'https://www.linkedin.com/in/zinab-elamir/' },
  { name: 'Maryam Hossam', url: 'https://www.linkedin.com/in/maryam-hossam/' },
  { name: 'Hassan Elkersh', url: 'https://www.linkedin.com/in/hassan-elkersh-4205931a6/' },
  { name: 'Mahmoud Ayman', url: 'https://www.linkedin.com/in/mahmoudsebeai/' },
]

const enter = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }

function DataConstellation() {
  return <div className="constellation" aria-hidden="true"><i className="orbit orbit-one" /><i className="orbit orbit-two" /><i className="data-node data-node-one" /><i className="data-node data-node-two" /><i className="data-node data-node-three" /><i className="data-node data-node-four" /><i className="data-link data-link-one" /><i className="data-link data-link-two" /></div>
}

function ExternalArrow() { return <ArrowUpRight size={19} strokeWidth={2.2} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" /> }

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-ink">
      <section className="hero-shell relative px-5 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-9">
        <DataConstellation />
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }} className="relative mx-auto max-w-2xl text-center">
          <motion.div variants={enter} className="brand-mark mx-auto mb-6"><img src={logo} alt="AutoPrepAI logo" className="h-full w-full object-contain" /></motion.div>
          <motion.div variants={enter} className="section-pill mx-auto w-fit"><Sparkles size={13} /> Graduation Project 2026</motion.div>
          <motion.h1 variants={enter} className="mt-4 text-[2.65rem] font-extrabold tracking-[-0.055em] text-ink sm:text-6xl">AutoPrep<span className="text-ocean">AI</span></motion.h1>
          <motion.p variants={enter} className="mt-3 text-base font-bold tracking-[-0.02em] text-ocean sm:text-lg">AI-Powered Tool for Data Cleaning and Preprocessing</motion.p>
        </motion.div>
      </section>

      <div className="relative mx-auto max-w-3xl px-5 pb-16 sm:px-8 sm:pb-20">
        <motion.a href="https://github.com/Hassannetsha/AutoPrepAI" target="_blank" rel="noreferrer" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={enter} whileHover={{ y: -5 }} whileTap={{ scale: 0.985 }} className="github-card group mb-14 flex items-center gap-4 rounded-[1.45rem] p-5 text-white sm:mb-16 sm:gap-5 sm:p-7">
          <span className="github-icon"><img src={githubIcon} alt="GitHub" /></span><span className="min-w-0 flex-1 text-left"><span className="block text-lg font-bold tracking-[-0.02em] sm:text-xl">GitHub Repository</span><span className="mt-1 block text-sm leading-6 text-white/80">Source code, documentation, and project details.</span></span><ExternalArrow />
        </motion.a>

        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }} variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
          <motion.div variants={enter} className="mb-6 text-center"><span className="section-label">THE PEOPLE BEHIND THE RESEARCH</span><h2 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] text-ink">Meet the Team</h2></motion.div>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {team.map((member, index) => <motion.a key={member.name} href={member.url} target="_blank" rel="noreferrer" variants={enter} whileHover={{ y: -4 }} whileTap={{ scale: 0.985 }} className={`team-card group ${index === team.length - 1 ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]' : ''}`}><span className="linkedin-icon"><img src={linkedinIcon} alt="LinkedIn" /></span><span className="min-w-0 flex-1 text-left"><span className="block font-bold tracking-[-0.015em] text-ink">{member.name}</span><span className="mt-0.5 block text-xs font-medium text-slate-500">LinkedIn Profile</span></span><ExternalArrow /></motion.a>)}
          </div>
        </motion.section>
      </div>

      <footer className="footer-grid border-t border-teal-50 px-5 py-10 text-center"><div className="relative mx-auto flex max-w-3xl flex-col items-center"><div className="mb-3 flex items-center gap-2 text-ocean"><Bot size={19} /><span className="font-extrabold tracking-[-0.02em]">AutoPrepAI</span></div><p className="text-sm text-slate-500">Faculty of Computers and Artificial Intelligence</p><p className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.17em] text-slate-400">Graduation Project</p></div></footer>
    </main>
  )
}

export default App
