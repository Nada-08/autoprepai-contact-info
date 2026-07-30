import { motion } from 'framer-motion'
import { ArrowUpRight, Bot } from 'lucide-react'
import logo from '../assets/logo.png'
import githubIcon from '../assets/github.svg'
import linkedinIcon from '../assets/linkedin.avif'

const team = [
  ['Nada Gamal', 'https://www.linkedin.com/in/nada-gamal8/'],
  ['Zinab Elamir', 'https://www.linkedin.com/in/zinab-elamir/'],
  ['Maryam Hossam', 'https://www.linkedin.com/in/maryam-hossam/'],
  ['Hassan Elkersh', 'https://www.linkedin.com/in/hassan-elkersh-4205931a6/'],
  ['Mahmoud Sebeai', 'https://www.linkedin.com/in/mahmoudsebeai/'],
]

const reveal = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }

function NetworkGraphic() {
  return <div className="network" aria-hidden="true">
    <span className="node n1" /><span className="node n2" /><span className="node n3" />
    <span className="node n4" /><span className="node n5" /><span className="line l1" />
    <span className="line l2" /><span className="line l3" />
  </div>
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-ink">
      <section className="hero relative px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
        <NetworkGraphic />
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: .1 } } }} className="relative mx-auto max-w-3xl text-center">
          <motion.div variants={reveal} className="mx-auto mb-6 w-fit rounded-[1.75rem] bg-white/70 p-1.5 shadow-float ring-1 ring-white/80 backdrop-blur sm:p-2">
            <img src={logo} alt="AutoPrepAI logo" className="h-24 w-24 rounded-[1.35rem] object-cover sm:h-28 sm:w-28" />
          </motion.div>
          <motion.h1 variants={reveal} className="text-4xl font-bold tracking-tight text-ink sm:text-6xl">AutoPrep<span className="text-ocean">AI</span></motion.h1>
          <motion.p variants={reveal} className="mx-auto mt-3 max-w-md text-base font-semibold leading-6 text-ocean sm:max-w-none sm:text-lg">AI-Powered Tool for Data Cleaning and Preprocessing</motion.p>
        </motion.div>
      </section>

      <div className="relative mx-auto max-w-3xl px-5 pb-16 sm:px-8">
        <motion.a href="https://github.com/Hassannetsha/AutoPrepAI" target="_blank" rel="noreferrer" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} whileHover={{ y: -5 }} whileTap={{ scale: .985 }} className="resource-card group mb-12 flex items-center gap-4 rounded-3xl p-5 text-white shadow-float sm:p-7">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/16 p-3 ring-1 ring-white/20"><img src={githubIcon} alt="GitHub" className="h-full w-full object-contain brightness-0 invert" /></span>
          <span className="min-w-0 flex-1 text-left"><span className="block text-lg font-bold">GitHub Repository</span><span className="mt-1 block text-sm leading-6 text-white/78">Source code, documentation, and project details.</span></span>
          <ArrowUpRight className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </motion.a>

        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ show: { transition: { staggerChildren: .08 } } }}>
          <motion.div variants={reveal} className="mb-5 text-center"><span className="eyebrow">THE PEOPLE BEHIND IT</span><h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Meet the Team</h2></motion.div>
          <div className="grid gap-3 sm:grid-cols-2">
            {team.map(([name, url], index) => <motion.a key={name} variants={reveal} href={url} target="_blank" rel="noreferrer" whileHover={{ y: -4 }} whileTap={{ scale: .985 }} className={`team-card group ${index === 4 ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.375rem)]' : ''}`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-1.5"><img src={linkedinIcon} alt="LinkedIn" className="h-8 w-8 object-contain" /></span>
              <span className="min-w-0 flex-1"><span className="block font-semibold text-ink">{name}</span><span className="mt-0.5 block text-xs text-slate-500">LinkedIn Profile</span></span>
              <ArrowUpRight size={18} className="text-teal-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </motion.a>)}
          </div>
        </motion.section>
      </div>

      <footer className="border-t border-teal-50 bg-slate-50/70 px-5 py-10 text-center">
        <div className="mx-auto flex max-w-3xl flex-col items-center"><div className="mb-3 flex items-center gap-2 text-ocean"><Bot size={20} /><span className="font-bold">AutoPrepAI</span></div><p className="text-sm text-slate-500">Faculty of Computers and Artificial Intelligence</p><p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">Graduation Project</p></div>
      </footer>
    </main>
  )
}

export default App
