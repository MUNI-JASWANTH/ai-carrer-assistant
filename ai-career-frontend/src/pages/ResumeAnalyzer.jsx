import { useEffect, useState } from "react";
import {
  FileText,
  Sparkles,
  Loader2,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Target,
  Lightbulb,
  BookOpen,
  MessageSquare,
  RefreshCw,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";
import clsx from "clsx";

import { resumeApi, aiApi } from "../api/client";

function ScoreCard({ score }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0));

  const level =
      safeScore >= 80
          ? {
            label: "Excellent",
            text: "text-emerald-400",
            bg: "bg-emerald-500/10",
            border: "border-emerald-500/30",
          }
          : safeScore >= 60
              ? {
                label: "Good",
                text: "text-amber-400",
                bg: "bg-amber-500/10",
                border: "border-amber-500/30",
              }
              : {
                label: "Needs Improvement",
                text: "text-red-400",
                bg: "bg-red-500/10",
                border: "border-red-500/30",
              };

  return (
      <div
          className={clsx(
              "rounded-2xl border p-6",
              level.bg,
              level.border
          )}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400 flex items-center gap-2">
              <Target size={16} />
              ATS Resume Score
            </p>

            <div className="flex items-end gap-3 mt-3">
            <span className="text-5xl font-bold text-white">
              {safeScore}%
            </span>

              <span
                  className={clsx(
                      "mb-1 px-2.5 py-1 rounded-lg text-xs font-semibold",
                      level.text,
                      level.bg
                  )}
              >
              {level.label}
            </span>
            </div>
          </div>

          <div className="w-20 h-20 rounded-full border-4 border-navy-600 flex items-center justify-center">
            <TrendingUp className={level.text} size={30} />
          </div>
        </div>

        <div className="mt-5">
          <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
            <div
                className="h-full bg-brand-500 rounded-full transition-all duration-700"
                style={{ width: `${safeScore}%` }}
            />
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-3">
          Score based on resume structure, skills, relevance and ATS-friendly
          content.
        </p>
      </div>
  );
}

function Section({ title, icon: Icon, children, className = "" }) {
  return (
      <section
          className={clsx(
              "rounded-2xl border border-navy-700 bg-navy-850/60 p-5",
              className
          )}
      >
        <div className="flex items-center gap-2 mb-4">
          <Icon size={18} className="text-brand-400" />
          <h2 className="text-base font-semibold text-white">{title}</h2>
        </div>

        {children}
      </section>
  );
}

function SkillList({ items = [], type = "normal" }) {
  if (!items?.length) {
    return (
        <p className="text-sm text-slate-500">
          No items returned by the AI analysis.
        </p>
    );
  }

  return (
      <div className="space-y-2">
        {items.map((item, index) => (
            <div
                key={`${item}-${index}`}
                className="flex items-start gap-3 rounded-xl border border-navy-700 bg-navy-900/50 px-4 py-3"
            >
              {type === "missing" ? (
                  <XCircle
                      size={17}
                      className="text-red-400 mt-0.5 flex-shrink-0"
                  />
              ) : (
                  <CheckCircle2
                      size={17}
                      className="text-emerald-400 mt-0.5 flex-shrink-0"
                  />
              )}

              <span className="text-sm text-slate-300">{item}</span>
            </div>
        ))}
      </div>
  );
}

function NumberedList({ items = [], icon: Icon = ChevronRight }) {
  if (!items?.length) {
    return (
        <p className="text-sm text-slate-500">
          No recommendations returned by the AI analysis.
        </p>
    );
  }

  return (
      <div className="space-y-3">
        {items.map((item, index) => (
            <div
                key={`${item}-${index}`}
                className="flex gap-3 rounded-xl border border-navy-700 bg-navy-900/50 p-4"
            >
              <div className="w-7 h-7 rounded-lg bg-brand-500/10 text-brand-400 flex items-center justify-center flex-shrink-0 text-xs font-semibold">
                {index + 1}
              </div>

              <div className="flex-1">
                <p className="text-sm text-slate-300 leading-6">{item}</p>
              </div>

              <Icon
                  size={15}
                  className="text-slate-600 mt-1 flex-shrink-0"
              />
            </div>
        ))}
      </div>
  );
}

export default function ResumeAnalyzer() {
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const [loadingResumes, setLoadingResumes] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const loadResumes = async () => {
    setLoadingResumes(true);
    setError("");

    try {
      const data = await resumeApi.getMyResumes();

      const list = Array.isArray(data)
          ? data
          : data?.content || data?.resumes || [];

      setResumes(list);

      if (list.length > 0 && !selectedResumeId) {
        setSelectedResumeId(String(list[0].id));
      }
    } catch (err) {
      console.error("Failed to load resumes:", err);
      setError("Unable to load your resumes.");
      toast.error("Could not load resumes.");
    } finally {
      setLoadingResumes(false);
    }
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const analyzeResume = async () => {
    if (!selectedResumeId) {
      toast.error("Please select a resume first.");
      return;
    }

    setAnalyzing(true);
    setError("");

    try {
      const result = await aiApi.analyzeResume(
          Number(selectedResumeId)
      );

      setAnalysis(result);

      toast.success("Resume analysis completed.");
    } catch (err) {
      console.error("Resume analysis failed:", err);

      const message =
          err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Resume analysis failed.";

      setError(message);
      toast.error(message);
    } finally {
      setAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setAnalysis(null);
    setError("");
  };

  const selectedResume = resumes.find(
      (resume) => String(resume.id) === String(selectedResumeId)
  );

  return (
      <div className="space-y-6 pb-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={21} className="text-brand-400" />

              <h1 className="text-2xl font-bold text-white">
                AI Resume Analyzer
              </h1>
            </div>

            <p className="text-sm text-slate-400 mt-1">
              Analyze your resume and get AI-powered recommendations to
              improve your career profile.
            </p>
          </div>

          {analysis && (
              <button
                  onClick={resetAnalysis}
                  className="btn-ghost text-sm py-2 px-4 flex items-center gap-2"
              >
                <RefreshCw size={14} />
                New Analysis
              </button>
          )}
        </div>

        {/* Resume selector */}
        {!analysis && (
            <section className="rounded-2xl border border-navy-700 bg-navy-850/60 p-5">
              <div className="flex items-center gap-2 mb-4">
                <FileText size={18} className="text-brand-400" />

                <div>
                  <h2 className="text-base font-semibold text-white">
                    Select Resume
                  </h2>

                  <p className="text-xs text-slate-500 mt-0.5">
                    Choose one of your uploaded resumes for analysis.
                  </p>
                </div>
              </div>

              {loadingResumes ? (
                  <div className="flex items-center gap-2 text-sm text-slate-400 py-4">
                    <Loader2 size={17} className="animate-spin" />
                    Loading your resumes...
                  </div>
              ) : resumes.length === 0 ? (
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                    <div className="flex gap-3">
                      <AlertTriangle
                          size={18}
                          className="text-amber-400 mt-0.5"
                      />

                      <div>
                        <p className="text-sm font-medium text-amber-300">
                          No resumes found
                        </p>

                        <p className="text-xs text-amber-400/70 mt-1">
                          Upload a resume before running an AI analysis.
                        </p>
                      </div>
                    </div>
                  </div>
              ) : (
                  <div className="space-y-4">
                    <select
                        value={selectedResumeId}
                        onChange={(e) => setSelectedResumeId(e.target.value)}
                        className="w-full rounded-xl border border-navy-600 bg-navy-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-500"
                    >
                      <option value="">Select a resume...</option>

                      {resumes.map((resume) => (
                          <option key={resume.id} value={resume.id}>
                            {resume.originalFileName ||
                                resume.fileName ||
                                `Resume #${resume.id}`}
                          </option>
                      ))}
                    </select>

                    {selectedResume && (
                        <div className="flex items-center gap-3 rounded-xl border border-navy-700 bg-navy-900/50 p-4">
                          <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                            <FileText size={19} className="text-red-400" />
                          </div>

                          <div>
                            <p className="text-sm font-medium text-white">
                              {selectedResume.originalFileName ||
                                  selectedResume.fileName ||
                                  `Resume #${selectedResume.id}`}
                            </p>

                            <p className="text-xs text-slate-500 mt-1">
                              Resume ID: {selectedResume.id}
                            </p>
                          </div>
                        </div>
                    )}

                    <button
                        onClick={analyzeResume}
                        disabled={!selectedResumeId || analyzing}
                        className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {analyzing ? (
                          <>
                            <Loader2 size={17} className="animate-spin" />
                            Analyzing Resume...
                          </>
                      ) : (
                          <>
                            <Sparkles size={17} />
                            Analyze Resume
                          </>
                      )}
                    </button>
                  </div>
              )}
            </section>
        )}

        {/* Error */}
        {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
              <div className="flex items-start gap-3">
                <XCircle
                    size={18}
                    className="text-red-400 mt-0.5 flex-shrink-0"
                />

                <div>
                  <p className="text-sm font-medium text-red-300">
                    Analysis failed
                  </p>

                  <p className="text-xs text-red-400/80 mt-1">
                    {error}
                  </p>
                </div>
              </div>
            </div>
        )}

        {/* Loading */}
        {analyzing && (
            <div className="rounded-2xl border border-brand-500/20 bg-brand-500/5 py-14 flex flex-col items-center justify-center">
              <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mb-4">
                <Sparkles
                    size={26}
                    className="text-brand-400 animate-pulse"
                />
              </div>

              <p className="text-white font-medium">
                AI is analyzing your resume...
              </p>

              <p className="text-sm text-slate-500 mt-1">
                Reviewing skills, ATS compatibility and career opportunities.
              </p>
            </div>
        )}

        {/* Results */}
        {analysis && !analyzing && (
            <>
              {/* Complete banner */}
              <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                      size={18}
                      className="text-emerald-400"
                  />

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Resume Analysis Complete
                    </p>

                    <p className="text-xs text-slate-500">
                      AI-powered analysis for{" "}
                      {selectedResume?.originalFileName ||
                          selectedResume?.fileName ||
                          `Resume #${selectedResumeId}`}
                    </p>
                  </div>
                </div>

                <button
                    onClick={analyzeResume}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5"
                >
                  <RefreshCw size={13} />
                  Analyze Again
                </button>
              </div>

              {/* Score */}
              <ScoreCard score={analysis.atsScore} />

              {/* Summary */}
              <Section title="AI Summary" icon={Sparkles}>
                <p className="text-sm text-slate-300 leading-7">
                  {analysis.summary ||
                      "No summary was returned by the AI analysis."}
                </p>
              </Section>

              {/* Skills */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Section title="Detected Skills" icon={CheckCircle2}>
                  <SkillList items={analysis.skills} />
                </Section>

                <Section title="Missing Skills" icon={XCircle}>
                  <SkillList
                      items={analysis.missingSkills}
                      type="missing"
                  />
                </Section>
              </div>

              {/* Strengths / Weaknesses */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Section title="Strengths" icon={TrendingUp}>
                  <NumberedList items={analysis.strengths} />
                </Section>

                <Section title="Weaknesses" icon={AlertTriangle}>
                  <NumberedList items={analysis.weaknesses} />
                </Section>
              </div>

              {/* Career suggestions */}
              <Section title="Career Suggestions" icon={Lightbulb}>
                <NumberedList items={analysis.careerSuggestions} />
              </Section>

              {/* Learning roadmap */}
              <Section title="Learning Roadmap" icon={BookOpen}>
                <NumberedList items={analysis.learningRoadmap} />
              </Section>

              {/* Interview questions */}
              <Section title="Interview Preparation" icon={MessageSquare}>
                <NumberedList items={analysis.interviewQuestions} />
              </Section>

              {/* Bottom action */}
              <div className="flex justify-center pt-2">
                <button
                    onClick={resetAnalysis}
                    className="btn-ghost flex items-center gap-2"
                >
                  <RefreshCw size={15} />
                  Analyze Another Resume
                </button>
              </div>
            </>
        )}
      </div>
  );
}