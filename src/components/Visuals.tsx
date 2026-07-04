import { CheckCircle2, CircleUserRound, Database, FileText, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import type { ReactNode } from 'react'

export function HeroWorkflow() {
  const nodes = [
    ['01', 'Incoming Enquiry', 'New request received'],
    ['02', 'AI Analysis', 'Intent and context understood'],
    ['03', 'Business Knowledge', 'Approved information added'],
    ['04', 'Decision', 'Next step prepared'],
    ['05', 'Human Approval', 'Important action reviewed'],
    ['06', 'Action Completed', 'System updated'],
  ]
  return (
    <div className="hero-workflow" aria-label="Illustration showing a controlled AI workflow from enquiry to completed action">
      <div className="hero-workflow__topbar"><span>Live workflow</span><span className="status-pill status-pill--lime"><span aria-hidden="true" />Controlled</span></div>
      <div className="hero-workflow__rail" aria-hidden="true" />
      <div className="hero-workflow__nodes">
        {nodes.map(([number, title, text], index) => (
          <div className={`hero-node hero-node--${index + 1}`} key={title}>
            <span className="hero-node__index">{number}</span>
            <div><strong>{title}</strong><small>{text}</small></div>
            {index === 4 ? <CircleUserRound aria-hidden="true" size={18} /> : index === 5 ? <CheckCircle2 aria-hidden="true" size={18} /> : <span className="hero-node__signal" aria-hidden="true" />}
          </div>
        ))}
      </div>
      <div className="hero-workflow__footer">
        <span><ShieldCheck aria-hidden="true" size={16} /> Human oversight active</span>
        <span>6 steps · 1 controlled workflow</span>
      </div>
    </div>
  )
}

export function WorkflowDiagram({ nodes, label = 'Workflow' }: { nodes: string[]; label?: string }) {
  return (
    <div className="workflow-diagram" aria-label={`${label}: ${nodes.join(' to ')}`}>
      {nodes.map((node, index) => (
        <div className="workflow-step" key={node}>
          <span className="workflow-step__number">{String(index + 1).padStart(2, '0')}</span>
          <strong>{node}</strong>
          {index < nodes.length - 1 && <span className="workflow-step__connector" aria-hidden="true"><span /></span>}
        </div>
      ))}
    </div>
  )
}

export function HumanHandoffVisual() {
  return (
    <div className="handoff-visual" aria-label="AI handles routine work, detects uncertainty, requests human review, and continues the workflow">
      <div className="handoff-lane handoff-lane--ai">
        <span className="handoff-lane__label"><Sparkles aria-hidden="true" size={16} /> AI lane</span>
        <div className="handoff-card"><small>Step 01</small><strong>Routine work handled</strong><span>Request understood and prepared</span></div>
        <div className="handoff-card handoff-card--warning"><small>Step 02</small><strong>Uncertainty detected</strong><span>Workflow pauses at the boundary</span></div>
      </div>
      <div className="handoff-bridge" aria-hidden="true"><span>Context preserved</span></div>
      <div className="handoff-lane handoff-lane--human">
        <span className="handoff-lane__label"><CircleUserRound aria-hidden="true" size={16} /> Human lane</span>
        <div className="handoff-card"><small>Review</small><strong>Human decision</strong><span>Approve, edit, or redirect</span></div>
        <div className="handoff-card handoff-card--success"><small>Continue</small><strong>Workflow resumes</strong><span>Decision carried into the next step</span></div>
      </div>
    </div>
  )
}

export function DashboardVisual() {
  return (
    <div className="dashboard-visual" aria-label="Representative custom business software interface">
      <div className="dashboard-visual__sidebar">
        <span className="mini-brand" />
        {[0, 1, 2, 3, 4].map((item) => <span key={item} className={item === 1 ? 'is-active' : ''} />)}
      </div>
      <div className="dashboard-visual__main">
        <div className="dashboard-visual__header"><div><small>Operations overview</small><strong>Good morning, team</strong></div><span className="dashboard-avatar" /></div>
        <div className="dashboard-kpis">
          <div><span>Open workflows</span><strong>18</strong><small>4 need review</small></div>
          <div><span>Completed today</span><strong>32</strong><small>Across 5 processes</small></div>
          <div><span>Exceptions</span><strong>03</strong><small>Human action needed</small></div>
        </div>
        <div className="dashboard-grid">
          <div className="dashboard-panel dashboard-panel--chart">
            <div className="panel-title"><strong>Workflow activity</strong><span>7 days</span></div>
            <div className="bars" aria-hidden="true">{[45, 68, 52, 82, 64, 92, 76].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div>
          </div>
          <div className="dashboard-panel">
            <div className="panel-title"><strong>Needs attention</strong><span>3 items</span></div>
            {['Missing information', 'Approval required', 'Unusual request'].map((item, index) => <div className="attention-row" key={item}><span className={`attention-dot attention-dot--${index}`} /><div><strong>{item}</strong><small>Workflow {1042 + index}</small></div><span>Review</span></div>)}
          </div>
        </div>
      </div>
    </div>
  )
}

export function SystemTransformationVisual({ before, after }: { before: string[]; after: string[] }) {
  return (
    <div className="transformation-visual">
      <div className="transformation-column transformation-column--before">
        <span className="visual-kicker">Before</span>
        {before.map((item, index) => <div key={item} className="loose-item"><span>{index + 1}</span>{item}</div>)}
      </div>
      <div className="transformation-core" aria-hidden="true"><Workflow /><span /><span /><span /></div>
      <div className="transformation-column transformation-column--after">
        <span className="visual-kicker">After</span>
        {after.map((item, index) => <div key={item} className="system-item"><CheckCircle2 size={16} />{item}<small>{String(index + 1).padStart(2, '0')}</small></div>)}
      </div>
    </div>
  )
}

export function KnowledgeToolsVisual({ items }: { items: string[] }) {
  const icons = [FileText, Database, Workflow, ShieldCheck]
  return (
    <div className="knowledge-tools-visual">
      <div className="knowledge-core"><Sparkles aria-hidden="true" /><strong>Agent role</strong><span>Defined responsibility</span></div>
      <div className="knowledge-orbit" aria-hidden="true" />
      {items.slice(0, 4).map((item, index) => {
        const Icon = icons[index]
        return <div className={`knowledge-source knowledge-source--${index + 1}`} key={item}><Icon aria-hidden="true" size={18} /><span>{item}</span></div>
      })}
    </div>
  )
}

export function IndustryScene({ type }: { type: 'education' | 'ecommerce' | 'professional-services' | 'real-estate' }) {
  const maps: Record<typeof type, { label: string; icon: ReactNode; rows: string[] }> = {
    education: { label: 'Learning operations', icon: <FileText />, rows: ['Course support', 'Learner progress', 'Knowledge help'] },
    ecommerce: { label: 'Seller operations', icon: <Database />, rows: ['Order enquiries', 'Content workflow', 'Daily reporting'] },
    'professional-services': { label: 'Client workflow', icon: <Workflow />, rows: ['Lead review', 'Onboarding', 'Document status'] },
    'real-estate': { label: 'Property enquiries', icon: <Sparkles />, rows: ['Requirements', 'Lead routing', 'Appointments'] },
  }
  const scene = maps[type]
  return (
    <div className={`industry-scene industry-scene--${type}`}>
      <div className="industry-scene__window">
        <div className="industry-scene__toolbar"><span /><span /><span /><small>{scene.label}</small></div>
        <div className="industry-scene__body">
          <div className="industry-scene__feature"><span>{scene.icon}</span><strong>{scene.label}</strong><small>Clear work. Shared context.</small></div>
          <div className="industry-scene__rows">{scene.rows.map((row, index) => <div key={row}><span>{String(index + 1).padStart(2, '0')}</span><strong>{row}</strong><small>{index === 1 ? 'In progress' : 'Ready'}</small></div>)}</div>
        </div>
      </div>
    </div>
  )
}
