import { useEffect, useState } from "react";
import {
    FileText,
    Sparkles,
    Loader2,
    Copy,
    Check,
    RefreshCw,
    Building2,
    Briefcase,
    ClipboardCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import { resumeApi, aiApi } from "../api/client";

export default function CoverLetter() {
    const [resumes, setResumes] = useState([]);
    const [selectedResumeId, setSelectedResumeId] = useState("");

    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [jobDescription, setJobDescription] = useState("");

    const [coverLetter, setCoverLetter] = useState("");

    const [loadingResumes, setLoadingResumes] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState("");

    const loadResumes = async () => {
        setLoadingResumes(true);

        try {
            const data = await resumeApi.getMyResumes();

            const list = Array.isArray(data)
                ? data
                : data?.content || data?.resumes || [];

            setResumes(list);

            if (list.length > 0) {
                setSelectedResumeId((current) =>
                    current ? current : String(list[0].id)
                );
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

    const generateCoverLetter = async () => {
        if (!selectedResumeId) {
            toast.error("Please select a resume.");
            return;
        }

        if (!company.trim()) {
            toast.error("Please enter the company name.");
            return;
        }

        if (!position.trim()) {
            toast.error("Please enter the position.");
            return;
        }

        if (!jobDescription.trim()) {
            toast.error("Please enter the job description.");
            return;
        }

        setGenerating(true);
        setError("");
        setCopied(false);

        try {
            const result = await aiApi.generateCoverLetter({
                resumeId: Number(selectedResumeId),
                company: company.trim(),
                position: position.trim(),
                jobDescription: jobDescription.trim(),
            });

            setCoverLetter(result?.coverLetter || "");

            toast.success("Cover letter generated.");
        } catch (err) {
            console.error("Cover letter generation failed:", err);

            const message =
                err?.response?.data?.message ||
                err?.response?.data?.error ||
                "Failed to generate cover letter.";

            setError(message);
            toast.error(message);
        } finally {
            setGenerating(false);
        }
    };

    const copyCoverLetter = async () => {
        if (!coverLetter) return;

        try {
            await navigator.clipboard.writeText(coverLetter);
            setCopied(true);
            toast.success("Cover letter copied.");

            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error("Unable to copy cover letter.");
        }
    };

    const reset = () => {
        setCoverLetter("");
        setError("");
        setCopied(false);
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
                        <FileText size={22} className="text-brand-400" />

                        <h1 className="text-2xl font-bold text-white">
                            Cover Letter Generator
                        </h1>
                    </div>

                    <p className="text-sm text-slate-400 mt-1">
                        Generate a tailored cover letter using your resume and target
                        job description.
                    </p>
                </div>

                {coverLetter && (
                    <button
                        onClick={reset}
                        className="btn-ghost text-sm py-2 px-4 flex items-center gap-2"
                    >
                        <RefreshCw size={14} />
                        New Cover Letter
                    </button>
                )}
            </div>

            {/* Generator form */}
            {!coverLetter && (
                <section className="rounded-2xl border border-navy-700 bg-navy-850/60 p-5">
                    <div className="flex items-center gap-2 mb-5">
                        <Sparkles size={18} className="text-brand-400" />

                        <div>
                            <h2 className="text-base font-semibold text-white">
                                Create Tailored Cover Letter
                            </h2>

                            <p className="text-xs text-slate-500 mt-0.5">
                                Provide the job information and AI will tailor the letter
                                to your profile.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        {/* Resume */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Resume
                            </label>

                            {loadingResumes ? (
                                <div className="flex items-center gap-2 text-sm text-slate-400">
                                    <Loader2 size={16} className="animate-spin" />
                                    Loading resumes...
                                </div>
                            ) : (
                                <select
                                    value={selectedResumeId}
                                    onChange={(e) =>
                                        setSelectedResumeId(e.target.value)
                                    }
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
                            )}

                            {selectedResume && (
                                <div className="flex items-center gap-3 mt-3">
                                    <FileText size={16} className="text-slate-500" />

                                    <span className="text-xs text-slate-400">
                    Using{" "}
                                        {selectedResume.originalFileName ||
                                            selectedResume.fileName ||
                                            `Resume #${selectedResume.id}`}
                  </span>
                                </div>
                            )}
                        </div>

                        {/* Company + Position */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Company
                                </label>

                                <div className="relative">
                                    <Building2
                                        size={16}
                                        className="absolute left-3 top-3.5 text-slate-500"
                                    />

                                    <input
                                        value={company}
                                        onChange={(e) => setCompany(e.target.value)}
                                        placeholder="e.g. Google"
                                        className="w-full rounded-xl border border-navy-600 bg-navy-900 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:border-brand-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Position
                                </label>

                                <div className="relative">
                                    <Briefcase
                                        size={16}
                                        className="absolute left-3 top-3.5 text-slate-500"
                                    />

                                    <input
                                        value={position}
                                        onChange={(e) => setPosition(e.target.value)}
                                        placeholder="e.g. Java Backend Developer"
                                        className="w-full rounded-xl border border-navy-600 bg-navy-900 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:border-brand-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* JD */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-sm font-medium text-slate-300">
                                    Job Description
                                </label>

                                <span className="text-xs text-slate-600">
                  {jobDescription.length} characters
                </span>
                            </div>

                            <textarea
                                value={jobDescription}
                                onChange={(e) =>
                                    setJobDescription(e.target.value)
                                }
                                rows={12}
                                placeholder="Paste the complete job description here..."
                                className="w-full rounded-xl border border-navy-600 bg-navy-900 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none resize-y focus:border-brand-500"
                            />
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                                <p className="text-sm text-red-300">{error}</p>
                            </div>
                        )}

                        {/* Generate */}
                        <button
                            onClick={generateCoverLetter}
                            disabled={
                                generating ||
                                loadingResumes ||
                                !selectedResumeId ||
                                !company.trim() ||
                                !position.trim() ||
                                !jobDescription.trim()
                            }
                            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {generating ? (
                                <>
                                    <Loader2 size={17} className="animate-spin" />
                                    Writing Cover Letter...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={17} />
                                    Generate Cover Letter
                                </>
                            )}
                        </button>
                    </div>
                </section>
            )}

            {/* Loading */}
            {generating && (
                <div className="rounded-2xl border border-brand-500/20 bg-brand-500/5 py-14 flex flex-col items-center">
                    <Sparkles
                        size={30}
                        className="text-brand-400 animate-pulse mb-4"
                    />

                    <p className="text-white font-medium">
                        Writing your tailored cover letter...
                    </p>

                    <p className="text-sm text-slate-500 mt-1">
                        AI is matching your experience with the job requirements.
                    </p>
                </div>
            )}

            {/* Result */}
            {coverLetter && !generating && (
                <>
                    {/* Success */}
                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <ClipboardCheck
                                size={18}
                                className="text-emerald-400"
                            />

                            <div>
                                <p className="text-sm font-semibold text-white">
                                    Cover Letter Generated
                                </p>

                                <p className="text-xs text-slate-500">
                                    Tailored for {position} at {company}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={copyCoverLetter}
                            className="btn-ghost text-sm py-2 px-3 flex items-center gap-2"
                        >
                            {copied ? (
                                <>
                                    <Check size={14} />
                                    Copied
                                </>
                            ) : (
                                <>
                                    <Copy size={14} />
                                    Copy
                                </>
                            )}
                        </button>
                    </div>

                    {/* Result */}
                    <section className="rounded-2xl border border-navy-700 bg-navy-850/60 overflow-hidden">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-navy-700">
                            <div className="flex items-center gap-2">
                                <FileText size={18} className="text-brand-400" />

                                <div>
                                    <h2 className="text-base font-semibold text-white">
                                        Your Cover Letter
                                    </h2>

                                    <p className="text-xs text-slate-500">
                                        You can edit the generated content before using it.
                                    </p>
                                </div>
                            </div>

                            <span className="text-xs text-slate-600">
                {coverLetter.length} characters
              </span>
                        </div>

                        <div className="p-5">
              <textarea
                  value={coverLetter}
                  onChange={(e) =>
                      setCoverLetter(e.target.value)
                  }
                  rows={24}
                  className="w-full rounded-xl border border-navy-700 bg-navy-900 px-5 py-4 text-sm leading-7 text-slate-200 outline-none resize-y focus:border-brand-500"
              />
                        </div>
                    </section>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row justify-center gap-3">
                        <button
                            onClick={copyCoverLetter}
                            className="btn-primary flex items-center justify-center gap-2"
                        >
                            {copied ? (
                                <>
                                    <Check size={16} />
                                    Copied to Clipboard
                                </>
                            ) : (
                                <>
                                    <Copy size={16} />
                                    Copy Cover Letter
                                </>
                            )}
                        </button>

                        <button
                            onClick={reset}
                            className="btn-ghost flex items-center justify-center gap-2"
                        >
                            <RefreshCw size={15} />
                            Generate Another
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}