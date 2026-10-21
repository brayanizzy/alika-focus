import { useMemo, useState } from 'react'
import { FileText, FolderKanban, Search, ShieldCheck } from 'lucide-react'
import { checkedAt, evidence, kindLabels, projects, proposedActions } from './data/dashboard'

function App() {
  const [query, setQuery] = useState('')
  const visibleProjects = useMemo(() => projects.filter(project =>
    `${project.name} ${project.category} ${project.findings.map(f => `${f.label} ${f.value ?? ''}`).join(' ')}`
      .toLocaleLowerCase('fr').includes(query.toLocaleLowerCase('fr'))), [query])

  return (
    <div className="audit-shell">
      <header className="topbar">
        <div className="brand audit-brand"><span className="brand-mark">A</span><strong>ALIKA FOCUS</strong></div>
        <label className="search-field"><Search size={18} /><input aria-label="Rechercher un projet ou un constat" type="search" placeholder="Rechercher un projet ou un constat" value={query} onChange={e => setQuery(e.target.value)} /></label>
      </header>
      <main className="workspace">
        <section className="page-heading">
          <div><p className="eyebrow">Portefeuille ALIKA-KONNECT</p><h1>Constats et sources</h1><p>Instantané documentaire vérifié le <time dateTime={checkedAt}>21 octobre 2026</time>.</p></div>
        </section>
        <p className="audit-notice">Lecture seule · Actualisation manuelle · Aucun contrôle de production effectué. L’interface ne dispose pas encore d’authentification réelle.</p>
        <section className="metric-strip" aria-label="Périmètre de cet audit">
          <article><span className="metric-icon metric-icon--blue"><FolderKanban size={20} /></span><div><strong>{projects.length}</strong><span>Dépôts examinés dans cet instantané</span></div></article>
          <article><span className="metric-icon metric-icon--gray"><FileText size={20} /></span><div><strong>{evidence.length}</strong><span>Références GitHub affichées</span></div></article>
          <article><span className="metric-icon metric-icon--yellow"><ShieldCheck size={20} /></span><div><strong>Inconnu</strong><span>Nombre réel de tâches ouvertes</span></div></article>
          <article><div><strong>Inconnu</strong><span>Décisions réellement en attente</span></div></article>
        </section>
        <section aria-label="Projets examinés">
          <div className="section-heading"><h2>Projets examinés</h2></div>
          {!visibleProjects.length && <p>Aucun projet ne correspond à cette recherche.</p>}
          {visibleProjects.map(project => <article className="audit-project" key={project.name}>
            <h2>{project.name}</h2><p>{project.category}</p>
            <dl className="finding-list">{project.findings.map(finding => <div key={finding.label}>
              <dt>{finding.label}</dt><dd><strong>{finding.value ?? 'Inconnu — preuve actuelle manquante'}</strong>
                {finding.evidenceIds.map(id => { const source = evidence.find(item => item.id === id)!; return <p key={id}><a href={`#source-${id}`}>{source.label}</a> · {kindLabels[source.kind]}</p> })}
              </dd>
            </div>)}</dl>
            <p><strong>Suite proposée, non engagée :</strong> {project.nextStep}</p>
          </article>)}
        </section>
        <section aria-labelledby="sources-title"><h2 id="sources-title">Sources et dates</h2>
          <p>La date de consultation indique quand le document a été lu. Elle ne renouvelle pas la date des faits rapportés.</p>
          <div className="source-list">{evidence.map(source => <article id={`source-${source.id}`} key={source.id}>
            <h3><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></h3>
            <p>{kindLabels[source.kind]} · Source : {source.sourceDate} · Consulté : {source.checkedAt}</p>
            <p>{source.scope}</p><small>Révision : {source.revision}</small>
          </article>)}</div>
        </section>
        <section className="audit-project"><h2>Actions proposées par cet audit</h2><p>Ces propositions ne constituent ni des tâches attribuées ni des décisions approuvées.</p><ul>{proposedActions.map(action => <li key={action}>{action}</li>)}</ul></section>
      </main>
    </div>
  )
}
export default App

