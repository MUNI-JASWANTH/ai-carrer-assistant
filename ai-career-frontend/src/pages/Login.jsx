import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, ArrowRight, Brain, FileText, Briefcase } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const FEATURES = [
  { icon: Brain, title: 'AI Career Chat', desc: 'Ask anything about your career path, skills, or job search' },
  { icon: FileText, title: 'Resume Analysis', desc: 'Upload your resume and get instant AI-powered feedback' },
  { icon: Briefcase, title: 'Job Matching', desc: 'Get personalized job recommendations based on your profile' },
]

export default function Login() {
  const { authenticated, login, initialized } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (initialized && authenticated) navigate('/dashboard')
  }, [authenticated, initialized, navigate])

  return (
    <div className="min-h-screen bg-navy-900 flex">
      {/* Left – Features panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-navy-800 border-r border-navy-600 p-12">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-tight">AI Career Assistant</p>
            <p className="text-slate-500 text-xs">Powered by Spring AI & RAG</p>
          </div>
        </div>

        {/* Feature list */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-3">
              Your intelligent<br />
              <span className="bg-gradient-to-r from-brand-400 to-ai-400 bg-clip-text text-transparent">
                career co-pilot
              </span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Ask career questions, analyze your resume, and get matched with jobs — all in one platform built with modern Spring AI technology.
            </p>
          </div>

          <div className="space-y-5">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-navy-700 border border-navy-500 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-brand-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{title}</p>
                  <p className="text-slate-500 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech badges */}
        <div>
          <p className="text-slate-600 text-xs mb-3">Built with</p>
          <div className="flex flex-wrap gap-2">
            {['Spring Boot', 'Spring AI', 'RAG', 'Keycloak', 'OAuth2'].map((t) => (
              <span key={t} className="badge badge-blue">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Right – Login CTA */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <p className="text-white font-bold text-lg">AI Career Assistant</p>
          </div>

          <div className="card">
            <h1 className="text-2xl font-bold text-white mb-2">Welcome back</h1>
            <p className="text-slate-400 text-sm mb-8">
              Sign in with your Keycloak account to continue to your career dashboard.
            </p>

            <button
              onClick={login}
              className="btn-primary w-full flex items-center justify-center gap-2 text-base py-3"
            >
              Sign in with Keycloak
              <ArrowRight size={18} />
            </button>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1 h-px bg-navy-600" />
              <span className="text-slate-600 text-xs">Secured by OpenID Connect</span>
              <div className="flex-1 h-px bg-navy-600" />
            </div>

            <p className="text-slate-600 text-xs text-center mt-4">
              Your session is protected with PKCE + OAuth 2.0. No credentials stored in the browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
