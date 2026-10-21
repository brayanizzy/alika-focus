import { useMemo, useState } from 'react'
import {
  Archive,
  ArrowRight,
  Bell,
  CheckSquare,
  ChevronRight,
  Clock3,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Search,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react'
import {
  decisions,
  documents,
  projects,
  tasks,
  type ProjectStatus,
} from './data/dashboard'

const filters: Array<{ label: string; value: ProjectStatus }> = [
  { label: 'Actifs', value: 'Actif' },
  { label: 'Suspendus', value: 'Suspendu' },
  { label: 'Historiques', value: 'Historique' },
]

const navItems = [
  { label: 'Vue d’ensemble', icon: LayoutDashboard, active: true },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Tâches', icon: CheckSquare },
  { label: 'Décisions', icon: ShieldCheck },
  { label: 'Documents', icon: FileText },
]

function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectStatus>('Actif')
  const [menuOpen, setMenuOpen] = useState(false)
  const visibleProjects = useMemo(
    () => projects.filter((project) => project.status === activeFilter),
    [activeFilter],
  )

  return (
    <div className="app-shell">
      <aside className={menuOpen ? 'sidebar sidebar--open' : 'sidebar'}>
        <div className="brand">
          <span className="brand-mark">A</span>
          <span>
            <strong>ALIKA</strong>
            <small>FOCUS</small>
          </span>
        </div>
        <button
          className="icon-button sidebar-close"
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMenuOpen(false)}
        >
          <X size={20} />
        </button>

        <nav aria-label="Navigation principale">
          <p className="nav-label">Espace de travail</p>
          {navItems.map(({ label, icon: Icon, active }) => (
            <button
              className={active ? 'nav-item nav-item--active' : 'nav-item'}
              type="button"
              key={label}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={19} strokeWidth={1.8} />
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item" type="button">
            <Settings size={19} strokeWidth={1.8} />
            Paramètres
          </button>
          <div className="profile">
            <span className="avatar">BI</span>
            <span>
              <strong>Administrateur</strong>
              <small>Espace privé</small>
            </span>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="icon-button menu-button"
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={21} />
          </button>
          <label className="search-field">
            <Search size={18} />
            <input type="search" placeholder="Rechercher dans l’espace de travail" />
          </label>
          <button className="icon-button notification-button" type="button" aria-label="Notifications">
            <Bell size={20} />
            <span aria-hidden="true" />
          </button>
        </header>

        <div className="workspace">
          <section className="page-heading">
            <div>
              <p className="eyebrow">Mercredi 21 octobre 2026</p>
              <h1>Vue d’ensemble</h1>
              <p>Les éléments qui demandent votre attention aujourd’hui.</p>
            </div>
            <div className="freshness">
              <Clock3 size={17} />
              Données de démonstration
            </div>
          </section>

          <section className="metric-strip" aria-label="Indicateurs principaux">
            <article>
              <span className="metric-icon metric-icon--yellow"><ShieldCheck size={20} /></span>
              <div><strong>{decisions.length}</strong><span>Décisions en attente</span></div>
            </article>
            <article>
              <span className="metric-icon metric-icon--blue"><FolderKanban size={20} /></span>
              <div><strong>2</strong><span>Projets prioritaires</span></div>
            </article>
            <article>
              <span className="metric-icon metric-icon--red"><CheckSquare size={20} /></span>
              <div><strong>{tasks.length}</strong><span>Tâches ouvertes</span></div>
            </article>
            <article>
              <span className="metric-icon metric-icon--gray"><Archive size={20} /></span>
              <div><strong>1</strong><span>Information à vérifier</span></div>
            </article>
          </section>

          <div className="dashboard-grid">
            <section className="primary-column">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">Priorité de décision</span>
                  <h2>Décisions en attente</h2>
                </div>
                <button className="text-button" type="button">Tout afficher <ArrowRight size={16} /></button>
              </div>
              <div className="decision-list">
                {decisions.map((decision, index) => (
                  <article className="decision-row" key={decision.title}>
                    <span className="decision-index">0{index + 1}</span>
                    <div>
                      <h3>{decision.title}</h3>
                      <p>{decision.project} · Proposée le {decision.proposedAt}</p>
                    </div>
                    <button className="review-button" type="button">
                      Examiner <ChevronRight size={16} />
                    </button>
                  </article>
                ))}
              </div>

              <div className="section-heading projects-heading">
                <div>
                  <span className="section-kicker">Portefeuille</span>
                  <h2>Projets</h2>
                </div>
                <div className="segmented-control" aria-label="Filtrer les projets">
                  {filters.map((filter) => (
                    <button
                      key={filter.value}
                      type="button"
                      className={activeFilter === filter.value ? 'is-active' : ''}
                      onClick={() => setActiveFilter(filter.value)}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="project-list">
                {visibleProjects.map((project) => (
                  <article className="project-row" key={project.name}>
                    <div className="project-main">
                      <div className="project-title-line">
                        <h3>{project.name}</h3>
                        <span className={`priority priority--${project.priority.toLowerCase()}`}>{project.priority}</span>
                      </div>
                      <p>{project.summary}</p>
                      <span className="project-meta">{project.category} · Vérifié le {project.verifiedAt}</span>
                    </div>
                    <div className="project-progress">
                      <div><span>Progression indicative</span><strong>{project.progress}%</strong></div>
                      <span className="progress-track"><span style={{ width: `${project.progress}%` }} /></span>
                      <p><strong>Prochaine étape :</strong> {project.nextStep}</p>
                    </div>
                    <button className="icon-button row-menu" type="button" aria-label={`Options pour ${project.name}`}>
                      <MoreHorizontal size={20} />
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <aside className="secondary-column">
              <section className="side-section">
                <div className="section-heading compact">
                  <div><span className="section-kicker">Suivi</span><h2>Tâches ouvertes</h2></div>
                  <button className="icon-button" type="button" aria-label="Voir toutes les tâches"><ArrowRight size={18} /></button>
                </div>
                <div className="task-list">
                  {tasks.map((task) => (
                    <article key={task.title}>
                      <span className={`task-state task-state--${task.state.toLowerCase().replace('à ', '').replace('é', 'e')}`} />
                      <div><h3>{task.title}</h3><p>{task.project}</p></div>
                      <span className="task-label">{task.state}</span>
                    </article>
                  ))}
                </div>
              </section>

              <section className="side-section documents-section">
                <div className="section-heading compact">
                  <div><span className="section-kicker">Références</span><h2>Documents récents</h2></div>
                  <button className="icon-button" type="button" aria-label="Voir tous les documents"><ArrowRight size={18} /></button>
                </div>
                <div className="document-list">
                  {documents.map((document) => (
                    <article key={document.title}>
                      <span className="file-icon"><FileText size={19} /></span>
                      <div><h3>{document.title}</h3><p>{document.project} · {document.version}</p></div>
                      <time>{document.verifiedAt}</time>
                    </article>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
