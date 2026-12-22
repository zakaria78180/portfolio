import { ArrowDown, ArrowUpRight, AtSign, Github, MapPin, MoveUpRight, Terminal } from 'lucide-react'

const skills = [
  { name: 'HTML & CSS', level: 95, label: 'Interface' },
  { name: 'JavaScript', level: 82, label: 'Développement' },
  { name: 'Python', level: 78, label: 'Automatisation' },
  { name: 'Ansible', level: 75, label: 'Infrastructure' },
  { name: 'Jinja2', level: 70, label: 'Templating' },
]

const projects = [
  {
    number: '01', category: 'WEB · FRONT-END', title: 'Site vitrine futuriste',
    description: 'Une expérience web responsive pour donner une identité forte à une marque créative.',
    stack: ['HTML', 'CSS', 'JavaScript'], mark: 'WEB',
  },
  {
    number: '02', category: 'SYSTÈMES · MONITORING', title: 'Dashboard système',
    description: 'Une interface de supervision synthétique pour rendre les indicateurs système plus lisibles.',
    stack: ['HTML', 'CSS', 'UI'], mark: 'SYS',
  },
  {
    number: '03', category: 'AUTOMATISATION · DEVOPS', title: 'Générateur Ansible',
    description: 'Un outil Python qui génère des playbooks Ansible à partir de données et de templates Jinja2.',
    stack: ['Python', 'Ansible', 'Jinja2'], mark: 'AUT',
  },
]

export function Portfolio() {
  return (
    <main>
      <header className="site-header">
        <a href="#accueil" className="brand" aria-label="Zakaria Azirar, accueil"><span className="brand-mark">z.</span><span>zakaria<span className="brand-muted">.azirar</span></span></a>
        <nav aria-label="Navigation principale">
          <a href="#profil">Profil</a><a href="#competences">Compétences</a><a href="#projets">Projets</a>
        </nav>
        <a className="header-contact" href="mailto:zakaria.azr789@gmail.com">Me contacter <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero section-wrap" id="accueil">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> EN FORMATION · OUVERT AUX OPPORTUNITÉS</p>
          <h1>Je construis<br />des systèmes <span className="hero-accent">qui font</span><br /><span className="hero-accent">avancer le web.</span></h1>
          <p className="hero-lede">Étudiant en administration système & DevOps, je transforme les idées en outils numériques utiles — de l’interface à l’automatisation.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projets">Découvrir mes projets <ArrowDown size={16} /></a><a className="button button-secondary" href="mailto:zakaria.azr789@gmail.com">Parlons de votre projet <MoveUpRight size={15} /></a></div>
          <div className="hero-meta"><span><MapPin size={14} /> Montigny-le-Bretonneux</span><span className="meta-divider" /><span>Bac+3/4 · Systèmes & DevOps</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration de terminal et automatisation">
          <div className="art-index">FIG. 01 <span>— STACK / SYSTEMS</span></div>
          <div className="terminal-window">
            <div className="terminal-top"><div className="window-dots"><i /><i /><i /></div><span>zakaria@portfolio: ~</span><span className="terminal-menu">···</span></div>
            <div className="terminal-body"><p><span className="terminal-muted">$</span> whoami</p><p className="terminal-output">zakaria-azirar</p><p><span className="terminal-muted">$</span> focus --list</p><p className="terminal-output">web, automation, systems</p><p><span className="terminal-muted">$</span> ansible-playbook deploy.yml</p><p className="terminal-success">✓ playbook complete <span>changed=0 failed=0</span></p><p className="terminal-prompt"><span className="terminal-muted">$</span> <i /></p></div>
          </div>
          <div className="art-stamp"><Terminal size={17} /><span>THINK<br />AUTOMATE<br />DEPLOY</span></div>
          <div className="art-caption">BUILDING WITH PURPOSE<br /><span>48°46&apos;N · 2°02&apos;E</span></div>
          <div className="art-line" />
        </div>
        <a className="scroll-cue" href="#profil"><span>FAIRE DÉFILER</span><ArrowDown size={14} /></a>
      </section>

      <section className="profile-section section-wrap" id="profil">
        <div className="section-label"><span>01</span> À PROPOS</div>
        <div className="profile-content"><div><p className="section-overline">TECHNIQUE, MAIS TOUJOURS HUMAIN.</p><h2>La bonne technologie<br />est celle qui <em>simplifie.</em></h2></div><div className="profile-description"><p>En formation Bac+3/4 en administration système & DevOps, j’aime transformer des idées en expériences web modernes, accessibles et efficaces.</p><p>Je m’intéresse particulièrement à l’automatisation, à l’administration des systèmes et à la création d’outils qui simplifient le quotidien. J’aime comprendre comment chaque couche fonctionne — puis les faire travailler ensemble.</p><a href="mailto:zakaria.azr789@gmail.com" className="text-link">Faire connaissance <ArrowUpRight size={15} /></a></div></div>
      </section>

      <section className="skills-section section-wrap" id="competences">
        <div className="section-label"><span>02</span> BOÎTE À OUTILS</div>
        <div className="skills-layout"><div className="skills-intro"><p className="section-overline">MES COMPÉTENCES</p><h2>Curieux par nature.<br /><em>Rigoureux</em> par méthode.</h2><p>Du code côté interface aux tâches répétitives côté infrastructure, j’aime apprendre en construisant.</p></div><div className="skills-list">{skills.map((skill) => <div className="skill-item" key={skill.name}><div className="skill-heading"><span>{skill.name}</span><span className="skill-category">{skill.label}</span></div><div className="skill-track" role="meter" aria-label={`${skill.name} — niveau indicatif`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.level}><span style={{ width: `${skill.level}%` }} /></div></div>)}</div></div>
        <div className="stack-note"><span className="status-dot" /> EN APPRENTISSAGE CONTINU <span className="stack-note-line" /> <span>DevOps · Web · Automatisation</span></div>
      </section>

      <section className="projects-section section-wrap" id="projets">
        <div className="section-label"><span>03</span> SÉLECTION DE PROJETS</div>
        <div className="projects-heading"><div><p className="section-overline">DU CONCRET, PAS QUE DES IDÉES.</p><h2>Ce que j’ai <em>construit.</em></h2></div><p>Trois terrains d’expérimentation,<br />une même envie : rendre les choses plus simples.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}><div className="project-number">{project.number}</div><div className="project-visual" aria-hidden="true"><span>{project.mark}</span><div className="visual-grid" /></div><div className="project-info"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="project-cta" aria-label="Projet présenté"><ArrowUpRight size={19} /></div></article>)}</div>
        <p className="project-footnote">Les projets sont présentés à titre de portfolio. Les liens vers les dépôts pourront être ajoutés ici.</p>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-inner"><div><p className="section-overline">ON CONSTRUIT QUELQUE CHOSE ?</p><h2>La suite commence<br /><em>par une conversation.</em></h2><p className="contact-copy">Une alternance, une collaboration ou un projet à construire ? Je serais ravi d’en discuter.</p></div><a href="mailto:zakaria.azr789@gmail.com" className="contact-link"><span><AtSign size={18} /> zakaria.azr789@gmail.com</span><ArrowUpRight size={21} /></a></div>
      </section>

      <footer className="site-footer section-wrap"><a href="#accueil" className="brand footer-brand"><span className="brand-mark">z.</span><span>zakaria<span className="brand-muted">.azirar</span></span></a><span>Conçu avec curiosité, à Montigny-le-Bretonneux.</span><a href="#accueil" className="back-top">RETOUR EN HAUT ↑</a></footer>
    </main>
  )
}
