import { useEffect, useState } from "react";
import {
  FileText,
  BrainCircuit,
  Briefcase,
  Target,
  ArrowRight,
  Upload,
  MessageSquare,
  BookOpen,
  Sparkles,
  Clock,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { resumeApi } from "../api/client";
import { useAuth } from "../context/AuthContext";

function StatCard({
                    icon: Icon,
                    label,
                    value,
                    description,
                    iconClass = "text-brand-400",
                  }) {
  return (
      <div className="card p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">{label}</p>

            <p className="text-3xl font-bold text-white mt-2">
              {value}
            </p>

            <p className="text-xs text-slate-600 mt-1">
              {description}
            </p>
          </div>

          <div className="w-11 h-11 rounded-xl bg-navy-700 flex items-center justify-center">
            <Icon size={21} className={iconClass} />
          </div>
        </div>
      </div>
  );
}

function QuickAction({
                       icon: Icon,
                       title,
                       description,
                       onClick,
                     }) {
  return (
      <button
          onClick={onClick}
          className="w-full text-left p-4 rounded-xl border border-navy-600 bg-navy-800/60 hover:bg-navy-700 hover:border-brand-500/30 transition-all group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
            <Icon
                size={18}
                className="text-brand-400"
            />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white group-hover:text-brand-400 transition-colors">
              {title}
            </p>

            <p className="text-xs text-slate-500 mt-0.5">
              {description}
            </p>
          </div>

          <ArrowRight
              size={16}
              className="text-slate-600 group-hover:text-brand-400 transition-colors"
          />
        </div>
      </button>
  );
}

function formatDate(dateValue) {
  if (!dateValue) return "Recently";

  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(dateValue));
  } catch {
    return "Recently";
  }
}

function getResumeName(resume) {
  return (
      resume.originalFileName ||
      resume.fileName ||
      resume.name ||
      `Resume #${resume.id}`
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    setLoading(true);

    try {
      const data = await resumeApi.getMyResumes();

      const resumeList = Array.isArray(data)
          ? data
          : data?.content ||
          data?.resumes ||
          [];

      setResumes(resumeList);
    } catch (error) {
      console.error(
          "Failed to load dashboard:",
          error
      );

      toast.error(
          "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const firstName =
      user?.firstName ||
      user?.username ||
      "there";

  const latestResume = resumes[0];

  return (
      <div className="min-h-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">

          {/* =====================================================
            HEADER
        ===================================================== */}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-bold text-white">
                  Welcome back, {firstName}
                </h1>

                <span className="text-2xl">
                👋
              </span>
              </div>

              <p className="text-slate-400 mt-2">
                Your AI-powered career workspace.
                Track your progress and take the next
                step toward your target role.
              </p>
            </div>

            <button
                onClick={loadDashboard}
                disabled={loading}
                className="btn-ghost flex items-center gap-2 self-start sm:self-auto"
            >
              <RefreshCw
                  size={15}
                  className={
                    loading
                        ? "animate-spin"
                        : ""
                  }
              />

              Refresh
            </button>
          </div>

          {/* =====================================================
            STATS
        ===================================================== */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

            <StatCard
                icon={FileText}
                label="My Resumes"
                value={
                  loading
                      ? "—"
                      : resumes.length
                }
                description="Uploaded resumes"
            />

            <StatCard
                icon={BrainCircuit}
                label="AI Resume Scans"
                value={
                  loading
                      ? "—"
                      : resumes.length
                }
                description="Available for analysis"
                iconClass="text-ai-400"
            />

            <StatCard
                icon={Briefcase}
                label="Job Matches"
                value="—"
                description="Explore personalized matches"
                iconClass="text-amber-400"
            />

            <StatCard
                icon={Target}
                label="Latest ATS Score"
                value="—"
                description="Analyze a resume to calculate"
                iconClass="text-emerald-400"
            />

          </div>

          {/* =====================================================
            MAIN GRID
        ===================================================== */}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            {/* ===================================================
              CAREER OVERVIEW
          =================================================== */}

            <div className="xl:col-span-2 card p-6">

              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Career Progress
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Your current career preparation status.
                  </p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                  <Target
                      size={20}
                      className="text-brand-400"
                  />
                </div>
              </div>

              {/* Resume Progress */}

              <div className="mb-6">

                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Resume readiness
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Analyze your resume to get an AI
                      readiness score.
                    </p>
                  </div>

                  <span className="text-sm text-slate-400">
                  Not analyzed
                </span>
                </div>

                <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
                  <div className="h-full w-0 bg-brand-500 rounded-full" />
                </div>

              </div>

              {/* Interview Progress */}

              <div className="mb-6">

                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Interview preparation
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Generate personalized questions from
                      your resume.
                    </p>
                  </div>

                  <span className="text-sm text-slate-400">
                  Ready
                </span>
                </div>

                <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
                  <div className="h-full w-1/4 bg-ai-500 rounded-full" />
                </div>

              </div>

              {/* Job Matching */}

              <div>

                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Job matching
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Compare your resume against target
                      job descriptions.
                    </p>
                  </div>

                  <span className="text-sm text-slate-400">
                  Ready
                </span>
                </div>

                <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
                  <div className="h-full w-1/2 bg-emerald-500 rounded-full" />
                </div>

              </div>

            </div>

            {/* ===================================================
              QUICK ACTIONS
          =================================================== */}

            <div className="card p-6">

              <div className="mb-5">
                <h2 className="text-lg font-semibold text-white">
                  Quick Actions
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Continue building your career.
                </p>
              </div>

              <div className="space-y-3">

                <QuickAction
                    icon={Upload}
                    title="Upload Resume"
                    description="Add a new resume"
                    onClick={() =>
                        navigate("/resume")
                    }
                />

                <QuickAction
                    icon={BrainCircuit}
                    title="Analyze Resume"
                    description="Get AI resume feedback"
                    onClick={() =>
                        navigate("/resume")
                    }
                />

                <QuickAction
                    icon={Briefcase}
                    title="Match a Job"
                    description="Compare resume with a JD"
                    onClick={() =>
                        navigate("/jobs")
                    }
                />

                <QuickAction
                    icon={MessageSquare}
                    title="Interview Prep"
                    description="Generate interview questions"
                    onClick={() =>
                        navigate("/interview")
                    }
                />

                <QuickAction
                    icon={BookOpen}
                    title="Learning Roadmap"
                    description="Build your skill roadmap"
                    onClick={() =>
                        navigate("/roadmap")
                    }
                />

              </div>
            </div>

          </div>

          {/* =====================================================
            RECENT RESUMES
        ===================================================== */}

          <div className="card p-6 mt-6">

            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Recent Resumes
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Your recently uploaded resumes.
                </p>
              </div>

              <button
                  onClick={() =>
                      navigate("/resume")
                  }
                  className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
              >
                View all
                <ArrowRight size={14} />
              </button>
            </div>

            {loading ? (
                <div className="py-10 text-center">
                  <RefreshCw
                      size={24}
                      className="animate-spin text-brand-400 mx-auto"
                  />

                  <p className="text-sm text-slate-500 mt-3">
                    Loading resumes...
                  </p>
                </div>
            ) : resumes.length === 0 ? (
                <div className="py-10 text-center">

                  <div className="w-12 h-12 rounded-xl bg-navy-700 flex items-center justify-center mx-auto">
                    <FileText
                        size={22}
                        className="text-slate-500"
                    />
                  </div>

                  <h3 className="text-white font-medium mt-4">
                    No resumes yet
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Upload your resume to start using
                    AI career tools.
                  </p>

                  <button
                      onClick={() =>
                          navigate("/resume")
                      }
                      className="btn-primary mt-4 inline-flex items-center gap-2"
                  >
                    <Upload size={15} />
                    Upload Resume
                  </button>

                </div>
            ) : (
                <div className="space-y-3">

                  {resumes
                      .slice(0, 5)
                      .map((resume) => (
                          <div
                              key={resume.id}
                              className="flex items-center gap-4 p-4 rounded-xl bg-navy-800/70 border border-navy-700 hover:border-navy-600 transition-colors"
                          >

                            <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                              <FileText
                                  size={19}
                                  className="text-brand-400"
                              />
                            </div>

                            <div className="flex-1 min-w-0">

                              <p className="text-sm font-medium text-white truncate">
                                {getResumeName(resume)}
                              </p>

                              <div className="flex items-center gap-2 mt-1">
                                <Clock
                                    size={12}
                                    className="text-slate-600"
                                />

                                <span className="text-xs text-slate-500">
                          {formatDate(
                              resume.createdAt ||
                              resume.uploadedAt ||
                              resume.createdDate
                          )}
                        </span>
                              </div>

                            </div>

                            <button
                                onClick={() =>
                                    navigate(
                                        `/resume?resumeId=${resume.id}`
                                    )
                                }
                                className="btn-ghost text-xs py-2 px-3 flex items-center gap-1"
                            >
                              Analyze
                              <ArrowRight size={13} />
                            </button>

                          </div>
                      ))}

                </div>
            )}

          </div>

          {/* =====================================================
            NEXT STEP
        ===================================================== */}

          <div className="mt-6 rounded-2xl border border-brand-500/20 bg-gradient-to-r from-brand-500/10 to-ai-500/5 p-6">

            <div className="flex flex-col md:flex-row md:items-center gap-5">

              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                <Sparkles
                    size={23}
                    className="text-brand-400"
                />
              </div>

              <div className="flex-1">

                <p className="text-xs uppercase tracking-wider font-semibold text-brand-400">
                  Recommended next step
                </p>

                <h2 className="text-lg font-semibold text-white mt-1">
                  Prepare for your next interview
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Use your resume to generate personalized
                  interview questions based on your target role.
                </p>

              </div>

              <button
                  onClick={() =>
                      navigate("/interview")
                  }
                  className="btn-primary flex items-center justify-center gap-2"
              >
                Start Preparation
                <ArrowRight size={15} />
              </button>

            </div>

          </div>

        </div>
      </div>
  );
}