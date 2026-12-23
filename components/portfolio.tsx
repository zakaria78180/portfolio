'use client'

import { useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  AtSign,
  BriefcaseBusiness,
  Code2,
  FileDown,
  GitBranch,
  GraduationCap,
  MapPin,
  MoveUpRight,
  Terminal,
} from 'lucide-react'
import type { PortfolioContent } from '@/lib/cms'

type Props = { content: PortfolioContent }

const terminalCommands = {
  whoami: { command: 'whoami', output: 'Zakaria Azirar', status: 'Étudiant en informatique' },
  stack: { command: 'stack --list', output: 'web · systèmes · support', status: 'BTS SIO — option SLAM' },
  objectif: { command: 'objectif --next', output: 'stage administrateur système DevOps', status: 'Disponible pour échanger' },
}

type TerminalCommand = keyof typeof terminalCommands

export function Portfolio({ content }: Props) {
  const [terminalCommand, setTerminalCommand] = useState<TerminalCommand>('objectif')
  const [projectFilter, setProjectFilter] = useState('Tout')
  const currentTerminal = terminalCommands[terminalCommand]
  const projectCategories = useMemo(() => ['Tout', ...new Set(content.projects.map((project) => project.data.category))], [content.projects])
  const visibleProjects = content.projects.filter((project) => projectFilter === 'Tout' || project.data.category === projectFilter)
  const skillGroups = ['Web', 'Systèmes & réseaux', 'Automatisation', 'Support']

  return (
    <main>
      <header className="site-header">
        <a href="#accueil" className="brand" aria-label="Zakaria Azirar, accueil"><span className="brand-mark">z.</span><span>zakaria<span className="brand-muted">.azirar</span></span></a>
        <nav aria-label="Navigation principale">
          <a href="#profil">Profil</a><a href="#competences">Compétences</a><a href="#parcours">Parcours</a><a href="#projets">Domaines</a>
        </nav>
        <a className="header-contact" href={content.profile.githubUrl} target="_blank" rel="noreferrer"><GitBranch size={15} /> GitHub <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero section-wrap" id="accueil">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> {content.profile.availability.toUpperCase()}</p>
          <h1>{content.profile.heroTitle}</h1> 
          <p className="hero-lede">{content.profile.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/CV_Zakaria_Azirar(3).pdf" download>Télécharger mon CV <FileDown size={16} /></a>
            <a className="button button-secondary" href={`mailto:${content.profile.email}`}>Me contacter <MoveUpRight size={15} /></a>
          </div>
          <div className="hero-meta"><span><MapPin size={14} /> {content.profile.location}</span><span className="meta-divider" /><span>BTS SIO · Préparation DevOps</span></div>
        </div>
        <div className="hero-art" aria-label="Terminal présentant le profil de Zakaria">
          <div className="art-index">PROFIL <span>— WEB / SYSTÈMES</span></div>
          <div className="terminal-window">
            <div className="terminal-top"><div className="window-dots"><i /><i /><i /></div><span>zakaria@portfolio: ~</span><span className="terminal-menu">···</span></div>
            <div className="terminal-body"><p><span className="terminal-muted">$</span> {currentTerminal.command}</p><p className="terminal-output">{currentTerminal.output}</p><p className="terminal-success">{currentTerminal.status}</p><p className="terminal-prompt"><span className="terminal-muted">$</span> <i /></p><div className="terminal-controls" role="group" aria-label="Explorer les informations du terminal">{(Object.keys(terminalCommands) as TerminalCommand[]).map((command) => <button type="button" key={command} onClick={() => setTerminalCommand(command)} aria-pressed={terminalCommand === command}>{command}</button>)}</div></div>
          </div>
          <div className="art-stamp"><Terminal size={17} /><span>APPRENDRE<br />PRATIQUER<br />PROGRESSER</span></div>
          <div className="art-caption">CANDIDATURE DE STAGE<br /><span>YVELINES · ÎLE-DE-FRANCE</span></div>
          <div className="art-line" />
        </div>
        <a className="scroll-cue" href="#profil"><span>FAIRE DÉFILER</span><ArrowDown size={14} /></a>
      </section>

      <section className="profile-section section-wrap" id="profil">
        <div className="section-label"><span>01</span> PROFIL</div>
        <div className="profile-content"><div><p className="section-overline">INFORMATIQUE · SERVICE · CURIOSITÉ</p><h2>Du concret, de la méthode et <em>l’envie d’apprendre.</em></h2></div><div className="profile-description"><p>{content.profile.about}</p><p>{content.profile.training}</p><a href={content.profile.githubUrl} className="text-link" target="_blank" rel="noreferrer">Voir mon GitHub <GitBranch size={15} /></a></div></div>
      </section>

      <section className="skills-section section-wrap" id="competences">
        <div className="section-label"><span>02</span> COMPÉTENCES</div>
        <div className="skills-layout"><div className="skills-intro"><p className="section-overline">MA BOÎTE À OUTILS</p><h2>Une base polyvalente.<br /><em>Un cap DevOps.</em></h2><p>Compétences acquises en formation et en expérience. Je continue à les renforcer par la pratique.</p></div><div className="skills-list">{skillGroups.map((group) => {
          const groupSkills = content.skills.filter((skill) => skill.data.group === group)
          if (!groupSkills.length) return null
          return <div className="skill-group" key={group}><h3>{group}</h3><div className="skill-chips">{groupSkills.map((skill) => <span className="skill-chip" key={skill.slug}>{skill.title}</span>)}</div></div>
        })}</div></div>
        <div className="stack-note"><span className="status-dot" /> EN APPRENTISSAGE CONTINU <span className="stack-note-line" /> <span>Web · systèmes · réseaux · support</span></div>
      </section>

      <section className="projects-section section-wrap" id="projets">
        <div className="section-label"><span>03</span> DOMAINES DE PRATIQUE</div>
        <div className="projects-heading"><div><p className="section-overline">CE QUE JE SAIS MOBILISER</p><h2>Web, systèmes & <em>support.</em></h2></div><a className="text-link" href={content.profile.githubUrl} target="_blank" rel="noreferrer">Explorer mon GitHub <ArrowUpRight size={15} /></a></div>
        <div className="project-filters" role="group" aria-label="Filtrer les domaines">{projectCategories.map((filter) => <button type="button" key={filter} className={projectFilter === filter ? 'project-filter active' : 'project-filter'} aria-pressed={projectFilter === filter} onClick={() => setProjectFilter(filter)}>{filter}<span>{filter === 'Tout' ? content.projects.length : content.projects.filter((project) => project.data.category === filter).length}</span></button>)}</div>
        <div className="project-list" aria-live="polite">{visibleProjects.map((project, index) => <article className="project-card" key={project.slug}><div className="project-number">0{index + 1}</div><div className="project-visual" aria-hidden="true"><span>{project.data.category === 'Axe de compétences' ? 'WEB' : project.data.category === 'Expérience terrain' ? 'IT' : 'OPS'}</span><div className="visual-grid" /></div><div className="project-info"><p className="project-category">{project.data.category.toUpperCase()}</p><h3>{project.title}</h3><p className="project-description">{project.data.description}</p><div className="project-tags">{project.data.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="project-cta" aria-hidden="true"><Code2 size={17} /></div></article>)}</div>
      </section>

      <section className="experience-section section-wrap" id="parcours">
        <div className="section-label"><span>04</span> EXPÉRIENCES & FORMATION</div>
        <div className="experience-grid">
          <div className="timeline-column"><div className="timeline-heading"><BriefcaseBusiness size={19} /><h2>Expériences</h2></div><div className="timeline-list">{content.experiences.map((entry) => <article className="timeline-item" key={entry.slug}><p className="timeline-date">{entry.data.dates}</p><h3>{entry.data.role}</h3><p className="timeline-place">{entry.title} <span>·</span> {entry.data.location}</p><p className="timeline-summary">{entry.data.summary}</p>{entry.data.tasks.length > 0 && <ul>{entry.data.tasks.map((task) => <li key={task}>{task}</li>)}</ul>}</article>)}</div></div>
          <div className="timeline-column"><div className="timeline-heading"><GraduationCap size={20} /><h2>Formation</h2></div><div className="timeline-list">{content.education.map((entry) => <article className="timeline-item" key={entry.slug}><p className="timeline-date">{entry.data.dates}</p><h3>{entry.title}</h3><p className="timeline-place">{entry.data.school} <span>·</span> {entry.data.location}</p><p className="timeline-summary">{entry.data.detail}</p></article>)}</div></div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-inner"><div><p className="section-overline">CANDIDATURE DE STAGE</p><h2>Prêt à apprendre<br /><em>au sein de votre équipe.</em></h2><p className="contact-copy">Je recherche un stage en administration systèmes et DevOps. Contactez-moi pour échanger sur vos besoins et les dates de stage.</p><div className="contact-details"><a href={`mailto:${content.profile.email}`}><AtSign size={16} /> {content.profile.email}</a><a href={`tel:${content.profile.phone.replaceAll(' ', '')}`}>{content.profile.phone}</a></div></div><div className="contact-actions"><a className="contact-link" href={`mailto:${content.profile.email}`}><span><AtSign size={18} /> Envoyer un e-mail</span><ArrowUpRight size={21} /></a><a className="contact-link" href={content.profile.githubUrl} target="_blank" rel="noreferrer"><span><GitBranch size={18} /> github.com/zakaria78180</span><ArrowUpRight size={21} /></a><a className="contact-link" href="/CV_Zakaria_Azirar(3).pdf" download><span><FileDown size={18} /> Télécharger le CV</span><ArrowDown size={18} /></a></div></div>
      </section>

      <footer className="site-footer section-wrap"><a href="#accueil" className="brand footer-brand"><span className="brand-mark">z.</span><span>zakaria<span className="brand-muted">.azirar</span></span></a><span>{content.profile.location} · Portfolio de candidature</span><a href="#accueil" className="back-top">RETOUR EN HAUT ↑</a></footer>
    </main>
  )
}
