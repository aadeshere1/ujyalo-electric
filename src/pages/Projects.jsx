import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services, projects } from '../data/content.js'
import ProjectFigure from '../components/ProjectFigure.jsx'
import { CtaBand } from './Home.jsx'
import Clients from '../components/Clients.jsx'

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const used = services.filter((s) => projects.some((p) => p.service === s.slug))
  const shown = filter === 'all' ? projects : projects.filter((p) => p.service === filter)

  return (
    <>
      <header className="pagehead">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/">Home</Link> / <span aria-current="page">Projects</span>
        </nav>
        <h1 className="pagehead__h">Our work</h1>
        <p className="pagehead__lede">A selection of jobs from around the valley: rooftops lit for the season, shop signs, board upgrades and quiet interior work.</p>
      </header>

      <div className="filters" role="group" aria-label="Filter projects by service">
        <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          All projects
        </button>
        {used.map((s) => (
          <button key={s.slug} type="button" aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)}>
            {s.name}
          </button>
        ))}
      </div>

      <div className="gallery">
        {shown.map((p, i) => (
          <ProjectFigure key={p.slug} p={p} eager={i < 2} />
        ))}
      </div>
      <Clients withLead={false} />
      <CtaBand />
    </>
  )
}
