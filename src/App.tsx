import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'

const Home = lazy(() => import('./pages/Home'))
const Agents = lazy(() => import('./pages/Agents'))
const AgentDetail = lazy(() => import('./pages/AgentDetail'))
const Automation = lazy(() => import('./pages/Automation'))
const CustomSoftware = lazy(() => import('./pages/CustomSoftware'))
const Solutions = lazy(() => import('./pages/Solutions'))
const IndustryDetail = lazy(() => import('./pages/IndustryDetail'))
const Work = lazy(() => import('./pages/Work'))
const About = lazy(() => import('./pages/About'))
const Insights = lazy(() => import('./pages/Insights'))
const Article = lazy(() => import('./pages/Article'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return <div className="route-fallback" role="status" aria-live="polite"><span /><span /><span /><p>Loading system</p></div>
}

export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ai-agents" element={<Agents />} />
          <Route path="ai-agents/:slug" element={<AgentDetail />} />
          <Route path="automation" element={<Automation />} />
          <Route path="custom-software" element={<CustomSoftware />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="solutions/:slug" element={<IndustryDetail />} />
          <Route path="work" element={<Work />} />
          <Route path="about" element={<About />} />
          <Route path="insights" element={<Insights />} />
          <Route path="insights/:slug" element={<Article />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Legal type="privacy" />} />
          <Route path="terms" element={<Legal type="terms" />} />
          <Route path="not-found" element={<NotFound />} />
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/home" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
