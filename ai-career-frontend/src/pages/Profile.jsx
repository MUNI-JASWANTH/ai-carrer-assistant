import { useEffect, useState } from 'react'
import {
  User,
  Mail,
  ShieldCheck,
  Github,
  Linkedin,
  Save,
  ExternalLink,
  Briefcase,
  Code2,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { profileApi } from '../api/client'

const EMPTY_PROFILE = {
  targetRole: '',
  skills: '',
  linkedinUrl: '',
  githubUrl: '',
}

export default function Profile() {
  const { user } = useAuth()

  const [profile, setProfile] = useState(EMPTY_PROFILE)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!user?.id) return

    loadProfile()
  }, [user?.id])

  const loadProfile = async () => {
    setLoading(true)

    try {
      const data = await profileApi.get(user.id)

      setProfile({
        targetRole: data?.targetRole || '',
        skills: data?.skills || '',
        linkedinUrl: data?.linkedinUrl || '',
        githubUrl: data?.githubUrl || '',
      })
    } catch {
      setProfile(EMPTY_PROFILE)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = async (event) => {
    event.preventDefault()

    if (!user?.id) {
      toast.error('User information is unavailable.')
      return
    }

    setSaving(true)

    try {
      await profileApi.update(user.id, profile)

      toast.success('Profile saved successfully.')
    } catch (error) {
      console.error('Profile save failed:', error)
      toast.error('Failed to save profile.')
    } finally {
      setSaving(false)
    }
  }

  const initials =
      `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}`
          .toUpperCase() || 'U'

  const displayName =
      `${user?.firstName || ''} ${user?.lastName || ''}`.trim() ||
      user?.username ||
      'User'

  if (loading) {
    return (
        <div className="min-h-full bg-navy-900 p-6 lg:p-10">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse space-y-6">
              <div className="h-8 w-32 bg-navy-800 rounded" />
              <div className="h-40 bg-navy-800 rounded-2xl" />
              <div className="h-96 bg-navy-800 rounded-2xl" />
            </div>
          </div>
        </div>
    )
  }

  return (
      <div className="min-h-full bg-navy-900 p-6 lg:p-10">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* Header */}
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white">
              Profile
            </h1>

            <p className="text-slate-500 mt-1">
              Manage your career preferences and account information.
            </p>
          </div>

          {/* Identity Card */}
          <section className="bg-navy-800 border border-navy-600 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">

              {/* Avatar */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-brand-500/20">
                {initials}
              </div>

              {/* User information */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-semibold text-white truncate">
                    {displayName}
                  </h2>

                  <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-full">
                  <ShieldCheck size={12} />
                  Verified
                </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-400 mt-2">
                  <Mail size={14} />
                  <span className="truncate">
                  {user?.email || 'No email available'}
                </span>
                </div>

                <p className="text-xs text-slate-600 mt-3">
                  Account managed by Keycloak
                </p>
              </div>
            </div>
          </section>

          {/* Career Profile */}
          <section className="bg-navy-800 border border-navy-600 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                <Briefcase
                    size={19}
                    className="text-brand-400"
                />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">
                  Career Profile
                </h2>

                <p className="text-sm text-slate-500">
                  Help the AI personalize your recommendations.
                </p>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-5">

              {/* Target Role */}
              <div>
                <label
                    htmlFor="targetRole"
                    className="block text-sm font-medium text-slate-300 mb-2"
                >
                  Target Role
                </label>

                <input
                    id="targetRole"
                    name="targetRole"
                    type="text"
                    value={profile.targetRole}
                    onChange={handleChange}
                    placeholder="e.g. Java Backend Developer / SDE-1"
                    className="input"
                />

                <p className="text-xs text-slate-600 mt-2">
                  Used for job matching, roadmap generation and career
                  recommendations.
                </p>
              </div>

              {/* Skills */}
              <div>
                <label
                    htmlFor="skills"
                    className="block text-sm font-medium text-slate-300 mb-2"
                >
                  Skills
                </label>

                <textarea
                    id="skills"
                    name="skills"
                    value={profile.skills}
                    onChange={handleChange}
                    rows={3}
                    placeholder="e.g. Java, Spring Boot, MySQL, Docker, AWS"
                    className="input resize-none"
                />

                <p className="text-xs text-slate-600 mt-2">
                  Separate skills with commas.
                </p>
              </div>

              {/* Social Profiles */}
              <div className="pt-4 border-t border-navy-700">
                <div className="flex items-center gap-2 mb-4">
                  <Code2 size={17} className="text-slate-400" />

                  <h3 className="text-sm font-semibold text-white">
                    Professional Profiles
                  </h3>
                </div>

                <div className="space-y-4">

                  {/* LinkedIn */}
                  <div>
                    <label
                        htmlFor="linkedinUrl"
                        className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2"
                    >
                      <Linkedin size={15} />
                      LinkedIn URL
                    </label>

                    <input
                        id="linkedinUrl"
                        name="linkedinUrl"
                        type="url"
                        value={profile.linkedinUrl}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/your-profile"
                        className="input"
                    />
                  </div>

                  {/* GitHub */}
                  <div>
                    <label
                        htmlFor="githubUrl"
                        className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2"
                    >
                      <Github size={15} />
                      GitHub URL
                    </label>

                    <input
                        id="githubUrl"
                        name="githubUrl"
                        type="url"
                        value={profile.githubUrl}
                        onChange={handleChange}
                        placeholder="https://github.com/your-username"
                        className="input"
                    />
                  </div>

                </div>
              </div>

              {/* Save */}
              <div className="pt-3 flex items-center gap-3">
                <button
                    type="submit"
                    disabled={saving}
                    className="btn-primary flex items-center gap-2 disabled:opacity-50"
                >
                  <Save size={16} />

                  {saving ? 'Saving...' : 'Save Profile'}
                </button>

                {profile.linkedinUrl && (
                    <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost flex items-center gap-2"
                    >
                      View LinkedIn
                      <ExternalLink size={14} />
                    </a>
                )}

                {profile.githubUrl && (
                    <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost flex items-center gap-2"
                    >
                      GitHub
                      <ExternalLink size={14} />
                    </a>
                )}
              </div>

            </form>
          </section>

          {/* Account Information */}
          <section className="bg-navy-800 border border-navy-600 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-ai-500/10 flex items-center justify-center">
                <User
                    size={18}
                    className="text-ai-400"
                />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">
                  Account
                </h2>

                <p className="text-sm text-slate-500">
                  Identity information from Keycloak.
                </p>
              </div>
            </div>

            <div className="divide-y divide-navy-700">

              <AccountRow
                  label="Username"
                  value={user?.username || '—'}
              />

              <AccountRow
                  label="Email"
                  value={user?.email || '—'}
              />

              <AccountRow
                  label="User ID"
                  value={user?.id || '—'}
              />

            </div>
          </section>

        </div>
      </div>
  )
}

function AccountRow({ label, value }) {
  return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4">
      <span className="text-sm text-slate-500">
        {label}
      </span>

        <span
            className="text-sm text-slate-300 font-medium sm:text-right truncate max-w-full sm:max-w-[60%]"
            title={value}
        >
        {value}
      </span>
      </div>
  )
}