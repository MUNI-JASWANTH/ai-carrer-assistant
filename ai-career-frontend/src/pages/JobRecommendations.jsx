import { useEffect, useState } from "react";
import {
  Briefcase,
  MapPin,
  Clock,
  ExternalLink,
  Star,
  RefreshCw,
  Loader2,
  Filter,
  FileText,
  Sparkles,
  Target,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Lightbulb,
  MessageSquare,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import toast from "react-hot-toast";
import clsx from "clsx";

import {
  jobsApi,
  resumeApi,
  aiApi,
} from "../api/client";

/* ============================================================
 * MATCH COLORS
 * ============================================================ */

const MATCH_COLORS = {
  high: "text-ai-400 bg-ai-500/15 border-ai-500/30",
  medium: "text-amber-400 bg-amber-500/15 border-amber-500/30",
  low: "text-slate-400 bg-slate-500/15 border-slate-500/30",
};

function getMatchLevel(score = 0) {
  if (score >= 80) return "high";
  if (score >= 60) return "medium";
  return "low";
}

/* ============================================================
 * JOB CARD
 * ============================================================ */

function JobCard({ job }) {
  const matchLevel = getMatchLevel(job.matchScore);

  return (
      <div className="card p-5">
        <div className="flex items-start gap-4">
          {/* Company logo placeholder */}
          <div className="w-11 h-11 rounded-xl bg-navy-700 border border-navy-600 flex items-center justify-center text-ai-400 font-bold flex-shrink-0">
            {(job.company || "C")[0]}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-white font-semibold">
                  {job.title}
                </h3>

                <p className="text-slate-400 text-sm mt-0.5">
                  {job.company}
                </p>
              </div>

              {job.matchScore !== undefined && (
                  <div
                      className={clsx(
                          "flex items-center gap-1 border rounded-lg px-2.5 py-1 text-xs font-semibold flex-shrink-0",
                          MATCH_COLORS[matchLevel]
                      )}
                  >
                    <Star size={11} />
                    {job.matchScore}% match
                  </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-500">
              {job.location && (
                  <span className="flex items-center gap-1">
                <MapPin size={12} />
                    {job.location}
              </span>
              )}

              {job.type && (
                  <span className="flex items-center gap-1">
                <Briefcase size={12} />
                    {job.type}
              </span>
              )}

              {job.postedAt && (
                  <span className="flex items-center gap-1">
                <Clock size={12} />
                    {job.postedAt}
              </span>
              )}
            </div>

            {/* Skills */}
            {job.skills?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {job.skills.slice(0, 6).map((skill) => (
                      <span key={skill} className="badge-blue">
                  {skill}
                </span>
                  ))}

                  {job.skills.length > 6 && (
                      <span className="badge text-slate-500">
                  +{job.skills.length - 6}
                </span>
                  )}
                </div>
            )}

            {/* Salary */}
            {job.salary && (
                <p className="text-ai-400 text-sm font-medium mt-3">
                  {job.salary}
                </p>
            )}

            {/* Actions */}
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-navy-700">
              {job.applyUrl ? (
                  <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary text-sm py-2 px-4 flex items-center gap-2"
                  >
                    Apply Now
                    <ExternalLink size={13} />
                  </a>
              ) : (
                  <button className="btn-primary text-sm py-2 px-4">
                    Apply Now
                  </button>
              )}

              <button className="btn-ghost text-sm py-2 px-4">
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
  );
}

/* ============================================================
 * DEMO JOBS
 * ============================================================ */

const DEMO_JOBS = [
  {
    id: 1,
    title: "Java Backend Developer",
    company: "Infosys",
    location: "Bengaluru",
    type: "Full-time",
    matchScore: 92,
    salary: "₹6–8 LPA",
    postedAt: "2 days ago",
    skills: [
      "Java",
      "Spring Boot",
      "Microservices",
      "MySQL",
      "Docker",
    ],
    applyUrl: "https://www.infosys.com/careers",
  },
  {
    id: 2,
    title: "Software Engineer – SDE1",
    company: "Walmart Global Tech",
    location: "Bengaluru",
    type: "Full-time",
    matchScore: 85,
    salary: "₹10–14 LPA",
    postedAt: "1 day ago",
    skills: [
      "Java",
      "Spring",
      "REST API",
      "Cloud",
      "Agile",
    ],
    applyUrl: "https://careers.walmart.com",
  },
  {
    id: 3,
    title: "Backend Engineer Intern",
    company: "Razorpay",
    location: "Bengaluru (Hybrid)",
    type: "Internship",
    matchScore: 78,
    salary: "₹35,000/month",
    postedAt: "3 days ago",
    skills: [
      "Java",
      "REST API",
      "Spring Boot",
      "PostgreSQL",
    ],
    applyUrl: "https://razorpay.com/jobs",
  },
  {
    id: 4,
    title: "Associate Software Engineer",
    company: "Wipro",
    location: "Hyderabad / Bengaluru",
    type: "Full-time",
    matchScore: 73,
    salary: "₹3.5–5 LPA",
    postedAt: "5 days ago",
    skills: [
      "Java",
      "Spring MVC",
      "Hibernate",
      "SQL",
    ],
    applyUrl: "https://careers.wipro.com",
  },
];

/* ============================================================
 * SCORE COMPONENT
 * ============================================================ */

function ScoreCard({ label, score, icon: Icon }) {
  const safeScore = Math.min(
      100,
      Math.max(0, Number(score) || 0)
  );

  const level = getMatchLevel(safeScore);

  return (
      <div className="bg-navy-800/70 border border-navy-700 rounded-xl p-4">
        <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
          <Icon size={14} />
          {label}
        </div>

        <div className="flex items-end justify-between gap-3">
        <span className="text-2xl font-bold text-white">
          {safeScore}%
        </span>

          <span
              className={clsx(
                  "text-xs font-medium px-2 py-1 rounded-md border",
                  MATCH_COLORS[level]
              )}
          >
          {safeScore >= 80
              ? "Strong"
              : safeScore >= 60
                  ? "Moderate"
                  : "Needs Work"}
        </span>
        </div>

        <div className="h-1.5 bg-navy-700 rounded-full mt-3 overflow-hidden">
          <div
              className="h-full bg-brand-500 rounded-full transition-all duration-700"
              style={{ width: `${safeScore}%` }}
          />
        </div>
      </div>
  );
}

/* ============================================================
 * LIST SECTION
 * ============================================================ */

function ResultList({
                      title,
                      items,
                      icon: Icon,
                      type = "default",
                    }) {
  if (!items?.length) {
    return null;
  }

  return (
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Icon
              size={16}
              className={
                type === "success"
                    ? "text-emerald-400"
                    : type === "danger"
                        ? "text-red-400"
                        : "text-brand-400"
              }
          />

          <h3 className="text-white font-semibold text-sm">
            {title}
          </h3>
        </div>

        <div className="space-y-2">
          {items.map((item, index) => (
              <div
                  key={`${item}-${index}`}
                  className="flex items-start gap-2.5 text-sm text-slate-300 bg-navy-800/50 border border-navy-700 rounded-lg px-3 py-2.5"
              >
                {type === "success" ? (
                    <CheckCircle2
                        size={15}
                        className="text-emerald-400 mt-0.5 flex-shrink-0"
                    />
                ) : type === "danger" ? (
                    <XCircle
                        size={15}
                        className="text-red-400 mt-0.5 flex-shrink-0"
                    />
                ) : (
                    <span className="text-brand-400 mt-0.5">
                •
              </span>
                )}

                <span>{item}</span>
              </div>
          ))}
        </div>
      </div>
  );
}

/* ============================================================
 * RESUME + JD MATCHER
 * ============================================================ */

function ResumeJobMatcher() {
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] =
      useState("");

  const [jobDescription, setJobDescription] =
      useState("");

  const [loadingResumes, setLoadingResumes] =
      useState(true);

  const [analyzing, setAnalyzing] =
      useState(false);

  const [result, setResult] = useState(null);

  const loadResumes = async () => {
    setLoadingResumes(true);

    try {
      const data = await resumeApi.getMyResumes();

      const resumeList = Array.isArray(data)
          ? data
          : data?.content ||
          data?.resumes ||
          data?.data ||
          [];

      setResumes(resumeList);

      if (resumeList.length > 0) {
        setSelectedResumeId(
            String(
                resumeList[0].resumeId ??
                resumeList[0].id
            )
        );
      }
    } catch (error) {
      console.error(
          "Failed to load resumes:",
          error
      );

      toast.error(
          "Unable to load your resumes."
      );
    } finally {
      setLoadingResumes(false);
    }
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const handleAnalyze = async () => {
    if (!selectedResumeId) {
      toast.error("Please select a resume.");
      return;
    }

    if (!jobDescription.trim()) {
      toast.error(
          "Please paste a job description."
      );
      return;
    }

    if (jobDescription.trim().length < 50) {
      toast.error(
          "Please provide a more complete job description."
      );
      return;
    }

    setAnalyzing(true);
    setResult(null);

    try {
      const response = await aiApi.matchJob({
        resumeId: Number(selectedResumeId),
        jobDescription:
            jobDescription.trim(),
      });

      setResult(response);

      toast.success(
          "Resume matched against the job description."
      );
    } catch (error) {
      console.error(
          "Resume-JD matching failed:",
          error
      );

      const status = error?.response?.status;

      if (status === 401) {
        toast.error(
            "Your session has expired. Please log in again."
        );
      } else if (status === 403) {
        toast.error(
            "You don't have permission to analyze this resume."
        );
      } else if (status === 404) {
        toast.error(
            "Resume could not be found."
        );
      } else {
        toast.error(
            error?.response?.data?.message ||
            "Unable to analyze the resume."
        );
      }
    } finally {
      setAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setJobDescription("");
  };

  return (
      <section className="space-y-5">
        {/* Section heading */}
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center">
              <Sparkles
                  size={18}
                  className="text-brand-400"
              />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Resume ↔ Job Match
              </h2>

              <p className="text-slate-500 text-xs mt-0.5">
                See how well your resume fits a specific
                job description.
              </p>
            </div>
          </div>
        </div>

        {/* Input card */}
        {!result && (
            <div className="card p-5 space-y-5">
              {/* Resume selector */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Select Resume
                </label>

                {loadingResumes ? (
                    <div className="flex items-center gap-2 text-slate-500 text-sm py-3">
                      <Loader2
                          size={16}
                          className="animate-spin"
                      />
                      Loading your resumes...
                    </div>
                ) : resumes.length === 0 ? (
                    <div className="flex items-center gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                      <FileText
                          size={18}
                          className="text-amber-400 flex-shrink-0"
                      />

                      <div>
                        <p className="text-amber-300 text-sm font-medium">
                          No resumes found
                        </p>

                        <p className="text-amber-400/70 text-xs mt-1">
                          Upload a resume before matching it
                          against a job description.
                        </p>
                      </div>
                    </div>
                ) : (
                    <div className="relative">
                      <select
                          value={selectedResumeId}
                          onChange={(event) =>
                              setSelectedResumeId(
                                  event.target.value
                              )
                          }
                          className="w-full appearance-none bg-navy-800 border border-navy-600 rounded-xl px-4 py-3 pr-10 text-sm text-slate-200 outline-none focus:border-brand-500 transition-colors"
                      >
                        {resumes.map((resume) => {
                          const id =
                              resume.resumeId ??
                              resume.id;

                          const name =
                              resume.fileName ??
                              resume.originalFileName ??
                              resume.name ??
                              `Resume #${id}`;

                          return (
                              <option
                                  key={id}
                                  value={id}
                              >
                                {name}
                              </option>
                          );
                        })}
                      </select>

                      <ChevronDown
                          size={16}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                      />
                    </div>
                )}
              </div>

              {/* JD */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-slate-300">
                    Job Description
                  </label>

                  <span className="text-xs text-slate-600">
                {jobDescription.length} characters
              </span>
                </div>

                <textarea
                    value={jobDescription}
                    onChange={(event) =>
                        setJobDescription(
                            event.target.value
                        )
                    }
                    placeholder={`Paste the complete job description here...

Example:
We are looking for a Java Backend Developer with strong experience in Spring Boot, REST APIs, microservices, MySQL, Docker and AWS...`}
                    rows={12}
                    className="w-full resize-y bg-navy-800 border border-navy-600 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 outline-none focus:border-brand-500 transition-colors leading-relaxed"
                />

                <p className="text-xs text-slate-600 mt-2">
                  For the best result, paste the complete job
                  description including responsibilities,
                  requirements and preferred skills.
                </p>
              </div>

              {/* Analyze button */}
              <button
                  onClick={handleAnalyze}
                  disabled={
                      analyzing ||
                      loadingResumes ||
                      resumes.length === 0 ||
                      !selectedResumeId ||
                      !jobDescription.trim()
                  }
                  className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {analyzing ? (
                    <>
                      <Loader2
                          size={17}
                          className="animate-spin"
                      />
                      Analyzing Resume...
                    </>
                ) : (
                    <>
                      <Sparkles size={17} />
                      Analyze Resume Against JD
                    </>
                )}
              </button>
            </div>
        )}

        {/* Result */}
        {result && (
            <div className="space-y-5">
              {/* Result header */}
              <div className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                          size={18}
                          className="text-emerald-400"
                      />

                      <h3 className="text-white font-semibold">
                        Match Analysis Complete
                      </h3>
                    </div>

                    <p className="text-slate-500 text-xs mt-1">
                      AI-powered comparison between your
                      resume and the selected job description.
                    </p>
                  </div>

                  <button
                      onClick={handleReset}
                      className="btn-ghost text-xs py-2 px-3 flex items-center gap-2"
                  >
                    <RotateCcw size={13} />
                    New Analysis
                  </button>
                </div>

                {/* Scores */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                  <ScoreCard
                      label="Overall Match"
                      score={result.matchScore}
                      icon={Target}
                  />

                  <ScoreCard
                      label="Keyword Coverage"
                      score={result.keywordCoverage}
                      icon={TrendingUp}
                  />
                </div>

                {/* Summary */}
                {result.summary && (
                    <div className="mt-5 p-4 rounded-xl bg-brand-500/5 border border-brand-500/15">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageSquare
                            size={15}
                            className="text-brand-400"
                        />

                        <h3 className="text-sm font-semibold text-white">
                          AI Summary
                        </h3>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed">
                        {result.summary}
                      </p>
                    </div>
                )}
              </div>

              {/* Skills */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="card p-5">
                  <ResultList
                      title="Matching Skills"
                      items={result.matchingSkills}
                      icon={CheckCircle2}
                      type="success"
                  />
                </div>

                <div className="card p-5">
                  <ResultList
                      title="Missing Skills"
                      items={result.missingSkills}
                      icon={XCircle}
                      type="danger"
                  />
                </div>
              </div>

              {/* Strengths */}
              <div className="card p-5">
                <ResultList
                    title="Resume Strengths"
                    items={result.strengths}
                    icon={TrendingUp}
                    type="success"
                />
              </div>

              {/* Improvements */}
              <div className="card p-5">
                <ResultList
                    title="Recommended Improvements"
                    items={result.improvements}
                    icon={Lightbulb}
                />
              </div>

              {/* Interview focus */}
              <div className="card p-5">
                <ResultList
                    title="Interview Focus Areas"
                    items={result.interviewFocus}
                    icon={MessageSquare}
                />
              </div>
            </div>
        )}
      </section>
  );
}

/* ============================================================
 * MAIN PAGE
 * ============================================================ */

export default function JobRecommendations() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [usingDemo, setUsingDemo] =
      useState(false);

  const fetchJobs = async () => {
    setLoading(true);

    try {
      const data =
          await jobsApi.getRecommendations({
            role: "java-backend",
            level: "fresher",
          });

      setJobs(
          data.jobs ||
          data ||
          []
      );

      setUsingDemo(false);
    } catch (error) {
      console.error(
          "Failed to fetch jobs:",
          error
      );

      setJobs(DEMO_JOBS);
      setUsingDemo(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const filtered = jobs.filter((job) => {
    if (filter === "high") {
      return job.matchScore >= 80;
    }

    if (filter === "internship") {
      return job.type
          ?.toLowerCase()
          .includes("intern");
    }

    return true;
  });

  return (
      <div className="space-y-8">
        {/* ======================================================
       * RESUME ↔ JD MATCHER
       * ====================================================== */}

        <ResumeJobMatcher />

        {/* ======================================================
       * JOB RECOMMENDATIONS
       * ====================================================== */}

        <section className="space-y-5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Briefcase
                    size={20}
                    className="text-brand-400"
                />

                <h2 className="text-lg font-semibold text-white">
                  Job Recommendations
                </h2>
              </div>

              <p className="text-slate-500 text-xs mt-1">
                {usingDemo
                    ? "Demo listings — connect backend to see personalized matches"
                    : `${jobs.length} jobs matched to your Java backend profile`}
              </p>
            </div>

            <button
                onClick={fetchJobs}
                disabled={loading}
                className="btn-ghost text-sm py-2 px-3 flex items-center gap-2 self-start sm:self-auto"
            >
              <RefreshCw
                  size={14}
                  className={
                    loading
                        ? "animate-spin"
                        : ""
                  }
              />
              Refresh
            </button>
          </div>

          {/* Demo notice */}
          {usingDemo && (
              <div className="flex items-center gap-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                <Filter
                    size={15}
                    className="text-amber-400 flex-shrink-0"
                />

                <p className="text-amber-300 text-xs">
                  Showing demo listings. Wire up{" "}
                  <code className="font-mono">
                    /api/v1/jobs/recommendations
                  </code>{" "}
                  in your Spring Boot backend to see live
                  results.
                </p>
              </div>
          )}

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            {[
              {
                id: "all",
                label: "All Jobs",
              },
              {
                id: "high",
                label: "Best Matches",
              },
              {
                id: "internship",
                label: "Internships",
              },
            ].map((f) => (
                <button
                    key={f.id}
                    onClick={() =>
                        setFilter(f.id)
                    }
                    className={clsx(
                        "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
                        filter === f.id
                            ? "bg-brand-500 text-white"
                            : "bg-navy-800 border border-navy-600 text-slate-400 hover:text-white"
                    )}
                >
                  {f.label}
                </button>
            ))}
          </div>

          {/* Job list */}
          {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2
                    size={28}
                    className="text-brand-400 animate-spin"
                />

                <p className="text-slate-400 text-sm">
                  Finding best matches for your profile…
                </p>
              </div>
          ) : filtered.length === 0 ? (
              <div className="text-center py-16">
                <Briefcase
                    size={40}
                    className="text-slate-700 mx-auto mb-3"
                />

                <p className="text-slate-400">
                  No jobs found for this filter.
                </p>
              </div>
          ) : (
              <div className="space-y-4">
                {filtered.map((job) => (
                    <JobCard
                        key={job.id}
                        job={job}
                    />
                ))}
              </div>
          )}
        </section>
      </div>
  );
}