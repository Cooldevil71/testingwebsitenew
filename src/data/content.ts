import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  BookOpenCheck,
  Bot,
  Boxes,
  BrainCircuit,
  Building2,
  ChartNoAxesCombined,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  GraduationCap,
  Headphones,
  Home,
  Inbox,
  Layers3,
  MessageSquareMore,
  Network,
  RefreshCw,
  Search,
  ShoppingBag,
  Sparkles,
  Workflow,
} from 'lucide-react'

export type Agent = {
  slug: string
  name: string
  role: string
  tagline: string
  description: string
  capabilities: string[]
  responsibilities: string[]
  scenario: { trigger: string; steps: string[]; outcome: string }
  tools: string[]
  handoff: string
  idealFor: string[]
  icon: LucideIcon
  accent: 'violet' | 'cyan' | 'lime'
  faqs: { question: string; answer: string }[]
}

export const agents: Agent[] = [
  {
    slug: 'sales-agent',
    name: 'Nova',
    role: 'AI Sales Agent',
    tagline: 'Turn more conversations into qualified opportunities.',
    description: 'Nova helps a business respond to enquiries, understand requirements, capture useful context, and prepare the next step without turning every conversation into a manual admin task.',
    capabilities: ['Qualify prospects', 'Capture requirements', 'Prepare follow-up'],
    responsibilities: ['Answer approved service questions', 'Collect lead details and buying context', 'Identify urgency and fit', 'Route opportunities to the right person', 'Support meeting booking', 'Prepare structured follow-up information'],
    scenario: { trigger: 'A new website enquiry arrives after hours.', steps: ['Understands the request', 'Checks approved service knowledge', 'Asks focused qualification questions', 'Structures the opportunity', 'Prepares the next action'], outcome: 'The team receives a useful, organized opportunity instead of a raw message.' },
    tools: ['Approved service knowledge', 'Lead qualification rules', 'Calendar or booking workflow concepts', 'CRM update workflow concepts'],
    handoff: 'Complex pricing, unusual requirements, or high-value opportunities can move directly to a person with the conversation context preserved.',
    idealFor: ['Professional services', 'Real estate teams', 'Education providers', 'Growing service businesses'],
    icon: Sparkles,
    accent: 'violet',
    faqs: [
      { question: 'Can the sales agent answer every question?', answer: 'It should answer from approved information and defined rules. Questions outside those boundaries should be escalated rather than guessed.' },
      { question: 'Can it replace a salesperson?', answer: 'The useful role is usually to remove repetitive qualification and follow-up work so people can focus on real conversations and decisions.' },
      { question: 'Can it qualify different types of leads?', answer: 'Yes. Qualification logic can be designed around different services, regions, budgets, urgency levels, or other business criteria.' },
    ],
  },
  {
    slug: 'support-agent',
    name: 'Echo',
    role: 'AI Customer Support Agent',
    tagline: 'Always available. Still under human control.',
    description: 'Echo provides consistent first-line support from approved business knowledge, helps customers navigate common questions, and recognizes when a person should take over.',
    capabilities: ['Answer approved questions', 'Guide customers', 'Escalate difficult cases'],
    responsibilities: ['Explain services and policies', 'Guide customers through common steps', 'Recognize uncertainty or sensitive situations', 'Collect context before escalation', 'Maintain consistent answers', 'Prepare concise handoff summaries'],
    scenario: { trigger: 'A customer asks about a policy and then describes an unusual problem.', steps: ['Answers the policy question', 'Detects the exception', 'Collects the key details', 'Marks the case for review', 'Prepares a handoff summary'], outcome: 'Routine support stays fast while the difficult case reaches the right person.' },
    tools: ['Approved policy knowledge', 'Service information', 'Escalation rules', 'Case summary workflow concepts'],
    handoff: 'When confidence is low, emotion is high, or an exception is detected, the agent can stop and route the case with a concise summary.',
    idealFor: ['E-commerce teams', 'Training providers', 'Service businesses', 'Membership organizations'],
    icon: Headphones,
    accent: 'cyan',
    faqs: [
      { question: 'How does it avoid making up answers?', answer: 'The system should be grounded in approved knowledge and designed to escalate rather than improvise outside its scope.' },
      { question: 'Can support remain human-led?', answer: 'Yes. The agent can handle routine questions while people retain control of exceptions, approvals, and sensitive conversations.' },
      { question: 'Can answers be updated?', answer: 'The knowledge source and operating rules should be maintainable so the support experience can change with the business.' },
    ],
  },
  {
    slug: 'knowledge-agent',
    name: 'Sage',
    role: 'AI Knowledge Agent',
    tagline: 'Turn scattered business knowledge into answers.',
    description: 'Sage helps employees find policies, procedures, documentation, and approved internal guidance without searching through folders and disconnected systems.',
    capabilities: ['Search approved knowledge', 'Surface procedures', 'Answer employee questions'],
    responsibilities: ['Search approved documentation', 'Explain internal procedures', 'Point people to source material', 'Identify missing knowledge', 'Summarize long guidance', 'Support consistent internal answers'],
    scenario: { trigger: 'An employee needs the correct process for an uncommon request.', steps: ['Understands the question', 'Searches approved sources', 'Finds the relevant procedure', 'Explains the steps', 'Links the source context'], outcome: 'The employee gets a grounded answer without relying on memory or repeated internal messages.' },
    tools: ['Policies', 'Procedure documents', 'Internal guides', 'Knowledge source permissions'],
    handoff: 'When documents conflict or the answer requires a policy decision, the question can be routed to the owner of that process.',
    idealFor: ['Operations teams', 'Education organizations', 'Professional services', 'Growing companies'],
    icon: BookOpenCheck,
    accent: 'lime',
    faqs: [
      { question: 'Does the knowledge agent need access to everything?', answer: 'No. Useful systems usually work best with approved sources, clear permissions, and a deliberate knowledge boundary.' },
      { question: 'Can it show where an answer came from?', answer: 'The experience can be designed to surface source context so people can verify important guidance.' },
      { question: 'What happens when documents disagree?', answer: 'Conflicts should be made visible and routed for human review instead of silently choosing one version.' },
    ],
  },
  {
    slug: 'operations-agent',
    name: 'Atlas',
    role: 'AI Operations Agent',
    tagline: 'Keep work moving, even when nobody is clicking buttons.',
    description: 'Atlas watches incoming work, classifies requests, updates systems, creates tasks, alerts teams, and helps operational workflows continue between human decisions.',
    capabilities: ['Monitor events', 'Trigger workflows', 'Prepare summaries'],
    responsibilities: ['Monitor incoming information', 'Classify requests', 'Update defined systems', 'Create tasks and alerts', 'Detect exceptions', 'Prepare operational summaries'],
    scenario: { trigger: 'A new operational request arrives with documents attached.', steps: ['Classifies the request', 'Extracts required information', 'Checks business rules', 'Creates the next task', 'Alerts the responsible team'], outcome: 'The request enters a clear workflow instead of waiting in an inbox.' },
    tools: ['Event triggers', 'Business rules', 'Task routing', 'System update workflow concepts'],
    handoff: 'Exceptions, missing information, or high-impact changes can pause automatically until a person reviews them.',
    idealFor: ['Operations teams', 'Multi-step service businesses', 'Education administration', 'Property operations'],
    icon: Workflow,
    accent: 'violet',
    faqs: [
      { question: 'Can an operations agent make changes automatically?', answer: 'Only defined actions should be available. High-impact actions can require explicit approval before execution.' },
      { question: 'What kinds of events can start a workflow?', answer: 'Examples include a new form, message, document, status change, scheduled check, or other defined business event.' },
      { question: 'How are exceptions handled?', answer: 'The workflow can detect missing data, conflicting conditions, or unusual cases and route them to a person.' },
    ],
  },
  {
    slug: 'research-agent',
    name: 'Scout',
    role: 'AI Research Agent',
    tagline: 'From information overload to useful insight.',
    description: 'Scout gathers information, compares options, analyzes documents, and organizes findings into structured outputs that support better human decisions.',
    capabilities: ['Gather information', 'Compare options', 'Structure findings'],
    responsibilities: ['Gather from approved sources', 'Analyze documents', 'Compare options against criteria', 'Organize evidence', 'Summarize findings', 'Highlight open questions'],
    scenario: { trigger: 'A team needs to compare several options before making a decision.', steps: ['Defines the criteria', 'Collects source material', 'Extracts comparable details', 'Organizes differences', 'Prepares a decision brief'], outcome: 'The team starts with structured evidence rather than an unmanageable pile of information.' },
    tools: ['Source lists', 'Documents', 'Comparison criteria', 'Structured output templates'],
    handoff: 'The agent organizes evidence; people remain responsible for judgment, risk, and final decisions.',
    idealFor: ['Strategy teams', 'Procurement support', 'Professional services', 'Education and training'],
    icon: Search,
    accent: 'cyan',
    faqs: [
      { question: 'Does the research agent make final decisions?', answer: 'Its strongest role is to organize evidence and make trade-offs visible. Final decisions remain with people.' },
      { question: 'Can it analyze internal documents?', answer: 'Yes, when those documents are deliberately included in the approved research scope.' },
      { question: 'How can research quality be controlled?', answer: 'Use defined sources, explicit criteria, structured outputs, and human review for important conclusions.' },
    ],
  },
  {
    slug: 'training-agent',
    name: 'Mentor',
    role: 'AI Training Agent',
    tagline: 'Learning support that is available when people need it.',
    description: 'Mentor supports onboarding and learning by answering from approved training materials, guiding learners, and helping people find relevant knowledge in context.',
    capabilities: ['Support onboarding', 'Explain training material', 'Guide learners'],
    responsibilities: ['Answer from training content', 'Explain policies and concepts', 'Guide learners to relevant material', 'Support onboarding questions', 'Reinforce knowledge', 'Identify repeated learning gaps'],
    scenario: { trigger: 'A new employee gets stuck during onboarding.', steps: ['Understands the question', 'Finds the relevant training content', 'Explains the concept', 'Points to the correct module', 'Escalates unresolved issues'], outcome: 'Learning support is available at the moment of need without removing the human training relationship.' },
    tools: ['Training materials', 'LMS content concepts', 'Onboarding guides', 'Knowledge boundaries'],
    handoff: 'Sensitive, policy-dependent, or unresolved questions can be routed to a manager, trainer, or subject owner.',
    idealFor: ['Education providers', 'Internal L&D teams', 'Franchise operations', 'Growing organizations'],
    icon: GraduationCap,
    accent: 'lime',
    faqs: [
      { question: 'Can it replace an LMS?', answer: 'No. It can complement a learning platform by making approved training knowledge easier to access and understand.' },
      { question: 'Can it support onboarding?', answer: 'Yes. It can answer recurring questions, explain steps, and guide people toward the right approved material.' },
      { question: 'Can trainers remain in control?', answer: 'Yes. The training team defines the knowledge sources, boundaries, escalation paths, and updates.' },
    ],
  },
]

export const flagshipServices = [
  { title: 'AI Agents', eyebrow: 'Digital responsibilities', description: 'Purpose-built agents that understand requests, use approved information, take defined actions, and know when a person should step in.', href: '/ai-agents', icon: Bot },
  { title: 'AI Automation', eyebrow: 'Work that keeps moving', description: 'Connect triggers, AI analysis, business rules, systems, and human approvals into practical workflows.', href: '/automation', icon: Workflow },
  { title: 'Custom Business Software', eyebrow: 'Built around your process', description: 'Replace fragile spreadsheets and disconnected tools with a clear application designed around how your business actually works.', href: '/custom-software', icon: Layers3 },
]

export type Industry = {
  slug: string
  name: string
  headline: string
  description: string
  icon: LucideIcon
  problems: string[]
  solutions: string[]
  scenario: string
  accent: 'violet' | 'cyan' | 'lime'
}

export const industries: Industry[] = [
  { slug: 'education', name: 'Education & Training', headline: 'Smarter Learning Systems. Better Support at Scale.', description: 'Build learning experiences and operational systems that make information easier to access, support easier to deliver, and administration easier to manage.', icon: GraduationCap, problems: ['Repeated learner questions', 'Scattered training knowledge', 'Manual onboarding support', 'Disconnected operational tracking'], solutions: ['AI course assistants', 'Employee onboarding', 'Knowledge systems', 'Training portals', 'LMS and Moodle-related solutions', 'Assessments and learning dashboards'], scenario: 'A learning portal can combine structured content, progress visibility, operational workflows, and an AI assistant grounded in approved material.', accent: 'violet' },
  { slug: 'ecommerce', name: 'E-commerce', headline: 'Automate the Work Behind Every Order.', description: 'Reduce the repetitive operational work around enquiries, content, reviews, reporting, and seller workflows.', icon: ShoppingBag, problems: ['Repeated customer questions', 'Manual content workflows', 'Unstructured order enquiries', 'Scattered operational reporting'], solutions: ['Customer support workflows', 'Seller operations', 'Enquiry handling', 'Product content workflows', 'Review management', 'Operational dashboards'], scenario: 'An enquiry workflow can understand the customer issue, organize the context, route exceptions, and prepare the next action for the team.', accent: 'cyan' },
  { slug: 'professional-services', name: 'Professional Services', headline: 'Less Administration. More Client Work.', description: 'Create cleaner handoffs from lead to client, organize knowledge, and automate the repetitive coordination surrounding professional work.', icon: Building2, problems: ['Manual lead qualification', 'Repeated onboarding tasks', 'Document-heavy processes', 'Knowledge trapped in people and folders'], solutions: ['Lead qualification', 'Client onboarding', 'Document workflows', 'Knowledge support', 'Reporting', 'Process automation'], scenario: 'A lead can move from enquiry to structured qualification, internal review, onboarding tasks, and a clear client workspace.', accent: 'lime' },
  { slug: 'real-estate', name: 'Real Estate', headline: 'Turn Property Enquiries Into Organized Opportunities.', description: 'Capture requirements, qualify enquiries, support appointment workflows, and give teams a clearer operational picture.', icon: Home, problems: ['High-volume unstructured enquiries', 'Repeated property questions', 'Manual lead routing', 'Lost follow-up context'], solutions: ['Enquiry qualification', 'Requirement capture', 'Appointment workflows', 'Lead routing', 'Knowledge support', 'Operational dashboards'], scenario: 'A property enquiry can be understood, matched to requirements, routed to the right person, and preserved as structured opportunity context.', accent: 'violet' },
]

export const workItems = [
  { title: 'Business Operations Command Center', challenge: 'Important work is spread across spreadsheets, messages, and manual follow-up.', approach: 'Design a central operational view with status, ownership, exceptions, and clear next actions.', type: 'Custom business application', capabilities: ['Workflow visibility', 'Task routing', 'Operational reporting'], icon: Boxes },
  { title: 'AI Customer Enquiry System', challenge: 'Teams repeatedly answer the same questions while valuable enquiries arrive without enough context.', approach: 'Combine approved knowledge, focused qualification, escalation, and structured handoff.', type: 'AI agent + workflow', capabilities: ['Knowledge answers', 'Lead capture', 'Human escalation'], icon: MessageSquareMore },
  { title: 'Education Management Portal', challenge: 'Learner information and administrative tasks are disconnected across tools.', approach: 'Create a focused portal for operational workflows, progress visibility, and staff actions.', type: 'Portal and workflow system', capabilities: ['Learner operations', 'Dashboards', 'Internal workflows'], icon: GraduationCap },
  { title: 'Internal Knowledge Assistant', challenge: 'Employees lose time searching folders and asking repeated internal questions.', approach: 'Create a grounded knowledge experience with approved sources and clear escalation.', type: 'AI knowledge system', capabilities: ['Knowledge retrieval', 'Source context', 'Escalation'], icon: BrainCircuit },
  { title: 'Finance and Operations Tracker', challenge: 'A spreadsheet has become a critical business system without clear controls or shared workflow.', approach: 'Move the process into a structured application with statuses, history, and reporting views.', type: 'Custom operational tool', capabilities: ['Structured records', 'Process controls', 'Reporting'], icon: ChartNoAxesCombined },
  { title: 'AI Learning Support Experience', challenge: 'Learners need help at different times, but repeated support questions consume training capacity.', approach: 'Ground an assistant in approved training material and connect unresolved questions to people.', type: 'Learning platform enhancement', capabilities: ['Training knowledge', 'Guided support', 'Human handoff'], icon: BookOpenCheck },
]

export const businessProblems = [
  { title: 'Repetitive enquiries', text: 'The same questions consume the attention of people who should be handling exceptions and relationships.', icon: Inbox },
  { title: 'Disconnected information', text: 'People search across documents, inboxes, and tools before they can make a simple decision.', icon: Network },
  { title: 'Manual follow-ups', text: 'Important next steps depend on someone remembering to chase, copy, update, or notify.', icon: RefreshCw },
  { title: 'Spreadsheet-based processes', text: 'Critical workflows become fragile when a spreadsheet starts acting like an application.', icon: BarChart3 },
  { title: 'Repetitive reporting', text: 'Teams rebuild the same summaries instead of working from a shared operational picture.', icon: ChartNoAxesCombined },
  { title: 'Copy-and-paste administration', text: 'Information moves by hand between forms, messages, documents, and systems.', icon: ClipboardCheck },
]

export const automationExamples = [
  { title: 'Lead handling', nodes: ['New Enquiry', 'AI Analysis', 'Lead Classification', 'Business System Update', 'Follow-Up Prepared', 'Team Notification'] },
  { title: 'Document processing', nodes: ['Document Received', 'Information Extracted', 'Data Checked', 'System Updated', 'Exception Detected', 'Human Review'] },
  { title: 'Customer feedback', nodes: ['Feedback Received', 'Sentiment Analysis', 'Issue Categorized', 'Urgent Case Escalated', 'Management Summary'] },
]

export const homeFaqs = [
  { question: 'What is an AI agent?', answer: 'An AI agent is most useful when it can understand a request, use approved information, take defined actions, and know when a person should step in.' },
  { question: 'How is an AI agent different from a chatbot?', answer: 'A basic chatbot mainly responds. An agent can be designed around a responsibility, use tools or business context, prepare actions, and participate in a controlled workflow.' },
  { question: 'Can an AI agent work with existing business tools?', answer: 'Often, yes. The right approach depends on the tools, available access, business rules, and the risk of each action. We design the workflow before assuming an integration.' },
  { question: 'Will AI replace our team?', answer: 'Our focus is usually repetitive work, information handling, and structured support. People remain important for judgment, relationships, exceptions, approvals, and accountability.' },
  { question: 'What happens when an agent is unsure?', answer: 'A well-designed system should detect uncertainty, stop where appropriate, preserve context, and escalate to a person rather than bluff.' },
  { question: 'Do you build custom software?', answer: 'Yes. We build custom applications, portals, dashboards, workflow tools, and operational systems around specific business processes.' },
  { question: 'Can you replace a spreadsheet-based process?', answer: 'Yes, when the process has outgrown a spreadsheet. We map the workflow, records, roles, controls, and reporting needs before designing the system that comes next.' },
  { question: 'How long does a project take?', answer: 'It depends on scope, integration complexity, content readiness, and decision speed. We prefer to define the problem and delivery stages before giving a timeline.' },
]

export type ArticleSection = { heading: string; paragraphs: string[]; bullets?: string[] }
export type Article = {
  slug: string
  title: string
  excerpt: string
  description: string
  readingLabel: string
  sections: ArticleSection[]
}

export const articles: Article[] = [
  {
    slug: 'ai-agent-vs-chatbot',
    title: 'AI Agent vs Chatbot: What Is the Difference?',
    excerpt: 'A practical way to separate chatbots, assistants, and agents—without turning the answer into technical theatre.',
    description: 'Understand the practical difference between chatbots, AI assistants, and AI agents, including tools, actions, boundaries, and human oversight.',
    readingLabel: '7 minute read',
    sections: [
      { heading: 'Start with the responsibility, not the label', paragraphs: ['The words chatbot, assistant, and agent are often used as if they mean the same thing. For a business, the useful difference is not the label on the interface. It is what the system is allowed to understand, access, prepare, and do.', 'A simple conversation box can still be valuable. The problem begins when a business expects a chatbot to behave like an operational system without defining knowledge, actions, risk, or handoff.'] },
      { heading: 'What a chatbot usually does', paragraphs: ['A chatbot primarily manages a conversation. It receives a message and returns a response. It may use prepared flows or business knowledge, but its main job is still conversational.'], bullets: ['Answer common questions', 'Guide someone through a fixed flow', 'Collect basic information', 'Point to relevant resources'] },
      { heading: 'What an AI assistant adds', paragraphs: ['An assistant usually helps a person complete work. It can summarize, draft, explain, compare, or organize information. The person remains the main operator and typically decides what happens next.'], bullets: ['Draft a follow-up', 'Summarize documents', 'Prepare a meeting brief', 'Organize notes into a useful structure'] },
      { heading: 'What makes an agent different', paragraphs: ['An agent is designed around a responsibility and a controlled operating loop. It can interpret an event, use approved context, decide among allowed next steps, prepare or take defined actions, and recognize when a person should intervene.', 'The important word is controlled. A useful agent is not an unlimited autonomous worker. It has boundaries, available tools, escalation rules, and observable outcomes.'], bullets: ['Understand a request or trigger', 'Use approved knowledge and context', 'Choose among defined actions', 'Update or prepare a business process step', 'Escalate uncertainty or exceptions'] },
      { heading: 'Tools and actions change the design', paragraphs: ['Once a system can interact with a calendar, CRM, document workflow, task queue, or internal application, the design problem becomes operational. Permissions, failure states, duplicate actions, approvals, and auditability matter as much as the conversation itself.'] },
      { heading: 'Human oversight is part of the system', paragraphs: ['Human involvement is not a failure of automation. It is often the correct design. Routine work can move quickly while unusual, sensitive, or high-impact decisions pause for review.', 'The practical question is not “Can AI do this?” It is “Which parts should run automatically, which parts should be prepared for approval, and which parts should remain human?”'] },
    ],
  },
  {
    slug: 'business-processes-to-automate',
    title: '7 Business Processes Worth Automating',
    excerpt: 'Look for repetitive movement of information, predictable decisions, and work that repeatedly waits for the same next step.',
    description: 'Seven practical business processes to consider for automation, from lead handling and enquiries to onboarding and knowledge retrieval.',
    readingLabel: '8 minute read',
    sections: [
      { heading: 'Automate friction, not complexity for its own sake', paragraphs: ['The best automation candidates are rarely the most impressive-looking processes. They are the repeated tasks that quietly consume attention: copying information, checking the same conditions, sending the same follow-up, and rebuilding the same report.', 'A strong candidate has a clear trigger, recognizable inputs, understandable rules, and a useful outcome. Exceptions should be visible rather than hidden.'] },
      { heading: '1. Lead handling', paragraphs: ['New enquiries often arrive with too little structure. Automation can capture the request, classify it, collect missing context, prepare the opportunity, and notify the right person.'] },
      { heading: '2. Repetitive enquiries', paragraphs: ['When the same approved answers are repeated every day, a support or knowledge workflow can provide consistent guidance and escalate unusual cases.'] },
      { heading: '3. Document processing', paragraphs: ['Documents can enter a defined pipeline: receive, extract, check, update, and route exceptions. The goal is not blind automation; it is reducing manual handling while keeping review where it matters.'] },
      { heading: '4. Reporting', paragraphs: ['If someone repeatedly gathers the same information from several places and rebuilds the same summary, the reporting workflow may be a good automation target.'] },
      { heading: '5. Internal requests', paragraphs: ['Requests for access, approvals, information, or operational support can be categorized, checked for required details, routed, and tracked more clearly.'] },
      { heading: '6. Onboarding', paragraphs: ['Customer or employee onboarding often contains repeated information collection, document checks, task creation, reminders, and knowledge questions.'] },
      { heading: '7. Knowledge retrieval', paragraphs: ['Employees repeatedly asking where a policy lives or how a process works is a signal that knowledge access—not only knowledge creation—needs improvement.'] },
      { heading: 'Choose the next process carefully', paragraphs: ['Start with one process that is frequent enough to matter and clear enough to improve. Map the current work before selecting tools. The outcome should be less coordination, fewer dropped steps, and a better operating picture.'] },
    ],
  },
  {
    slug: 'from-spreadsheets-to-custom-software',
    title: 'From Spreadsheets to Custom Business Software',
    excerpt: 'Spreadsheets are excellent tools. The problem is using one as a mission-critical application after the process has changed.',
    description: 'Learn when spreadsheets still work, the warning signs of operational risk, and when custom business software becomes useful.',
    readingLabel: '9 minute read',
    sections: [
      { heading: 'Spreadsheets are not the enemy', paragraphs: ['A spreadsheet is one of the fastest ways to model a process, test a calculation, organize a list, or create an early operational tool. Many useful systems begin there.', 'The issue is not that the business uses spreadsheets. The issue is when a spreadsheet becomes the place where a complex multi-person process is expected to behave like software.'] },
      { heading: 'When a spreadsheet still works well', paragraphs: ['Keep the spreadsheet when the process is understandable, ownership is clear, the number of users is manageable, errors are easy to detect, and the workflow does not require complex permissions or status logic.'] },
      { heading: 'Warning signs that the process has outgrown it', paragraphs: ['Several signals tend to appear together.'], bullets: ['Multiple versions circulate', 'People overwrite each other’s work', 'Important actions depend on cell colors or memory', 'The same data is copied into several tools', 'Permissions are difficult to control', 'Reporting requires manual reconstruction', 'The process needs reminders, approvals, or role-based actions'] },
      { heading: 'The operational risk is usually hidden coordination', paragraphs: ['A fragile process often survives because experienced people remember the missing steps. They know which tab matters, who must be messaged, and which exception requires a workaround. That knowledge is valuable, but the process becomes difficult to scale or hand over.'] },
      { heading: 'What a custom system changes', paragraphs: ['Custom software can turn rows and memory into records, statuses, responsibilities, rules, workflows, and shared views. It does not need to be enormous. A focused application can solve one important process well.'], bullets: ['Central application instead of scattered files', 'Clear workflow instead of manual follow-up', 'Shared information instead of private context', 'Live reporting instead of repeated reconstruction'] },
      { heading: 'Start with the process map', paragraphs: ['Before building, define the trigger, inputs, roles, decisions, exceptions, outputs, and reporting needs. The useful question is not “What features should the app have?” It is “What work must become clearer, safer, or easier?”'] },
    ],
  },
]

export const solutionCapabilities = [
  { title: 'AI-Ready Websites and Portals', text: 'We do not just build websites. We build business systems with a front door.', items: ['Lead capture', 'Agent integration concepts', 'Appointment workflows', 'Customer portals', 'Interactive tools', 'Personalized experiences'], icon: Network },
  { title: 'Microsoft 365 and Business Process Solutions', text: 'Use familiar business environments to make approvals, information, and internal workflows easier to manage.', items: ['Workflow automation', 'SharePoint solutions', 'Internal portals', 'Approval processes', 'Power Automate workflows', 'Information management'], icon: Boxes },
  { title: 'Learning Platforms and AI Training Solutions', text: 'A real specialization in learning portals, LMS solutions, Moodle-related systems, onboarding, and AI learning support.', items: ['Learning portals', 'LMS solutions', 'Moodle-related solutions', 'Employee onboarding', 'AI learning assistants', 'Training dashboards'], icon: GraduationCap },
  { title: 'E-commerce Automation', text: 'Reduce repetitive work around support, content, reviews, enquiries, and operational reporting.', items: ['Support workflows', 'Product content workflows', 'Review management', 'Order enquiry workflows', 'Seller dashboards', 'Business reporting'], icon: ShoppingBag },
]

export const processSteps = [
  { number: '01', title: 'Discover', text: 'Understand the process and business problem.' },
  { number: '02', title: 'Design', text: 'Map the experience, boundaries, and workflow.' },
  { number: '03', title: 'Build', text: 'Develop the system, interface, and operating logic.' },
  { number: '04', title: 'Improve', text: 'Test, refine, and expand based on real use.' },
]

export const whyPoints = [
  'Business-first thinking',
  'Practical implementation',
  'Custom workflows',
  'Human oversight',
  'Maintainable technology',
  'Clear user experience',
]

export const customSoftwareTypes = [
  'Business applications', 'Client portals', 'Employee portals', 'Management systems', 'Dashboards', 'Tracking tools', 'Quotation systems', 'Reporting systems', 'Business command centers', 'Operational tools', 'Custom web applications',
]

export const automationUseCases = [
  'Lead automation', 'Customer enquiry automation', 'Email automation', 'Document processing', 'Reporting automation', 'CRM workflows', 'Approval workflows', 'Task routing', 'Notifications', 'Data synchronization', 'AI-assisted business processes',
]

export const softwareVisualTabs = [
  { label: 'Operations', icon: Boxes },
  { label: 'Clients', icon: Building2 },
  { label: 'Workflow', icon: Workflow },
  { label: 'Reporting', icon: BarChart3 },
]

export const systemBeforeAfter = {
  before: ['Spreadsheet', 'Manual Follow-Up', 'Disconnected Documents'],
  after: ['Central Application', 'Clear Workflow', 'Shared Information', 'Live Reporting'],
}

export const knowledgeFlow = [
  { label: 'Approved knowledge', icon: BookOpenCheck },
  { label: 'Business rules', icon: CheckCircle2 },
  { label: 'Defined actions', icon: Workflow },
  { label: 'Human oversight', icon: Building2 },
]

export const detailIcons = { FileSearch, CheckCircle2, Workflow }
