import { useEffect, useState } from "react";
import {
    BookOpen,
    Sparkles,
    Loader2,
    FileText,
    CheckCircle2,
    Clock3,
    Target,
    RefreshCw,
    ArrowRight,
    GraduationCap,
} from "lucide-react";
import toast from "react-hot-toast";
import clsx from "clsx";

import { resumeApi, aiApi } from "../api/client";

function RoadmapStep({ step }) {
    return (
        <div className="relative flex gap-4">
            <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 font-bold text-sm flex-shrink-0">
                    {step.step}
                </div>

                <div className="w-px flex-1 bg-navy-700 mt-2" />
            </div>

            <div className="flex-1 pb-6">
                <div className="rounded-2xl border border-navy-700 bg-navy-850/60 p-5">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                        <div>
                            <h3 className="text-base font-semibold text-white">
                                {step.topic}
                            </h3>

                            <p className="text-sm text-slate-400 mt-2 leading-6">
                                {step.reason}
                            </p>
                        </div>

                        {step.duration && (
                            <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-navy-900 border border-navy-700 rounded-lg px-3 py-1.5 flex-shrink-0">
                                <Clock3 size={13} />
                                {step.duration}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function LearningRoadmap() {
    const [resumes, setResumes] = useState([]);
    const [selectedResumeId, setSelectedResumeId] = useState("");
    const [targetRole, setTargetRole] = useState("");

    const [roadmap, setRoadmap] = useState(null);
    const [loadingResumes, setLoadingResumes] = useState(true);
    const [generating, setGenerating] = useState(false);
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

    const generateRoadmap = async () => {
        if (!selectedResumeId) {
            toast.error("Please select a resume.");
            return;
        }

        if (!targetRole.trim()) {
            toast.error("Please enter your target role.");
            return;
        }

        setGenerating(true);
        setError("");

        try {
            const result = await aiApi.learningRoadmap({
                resumeId: Number(selectedResumeId),
                targetRole: targetRole.trim(),
            });

            setRoadmap(result);

            toast.success("Learning roadmap generated.");
        } catch (err) {
            console.error("Roadmap generation failed:", err);

            const message =
                err?.response?.data?.message ||
                err?.response?.data?.error ||
                "Failed to generate learning roadmap.";

            setError(message);
            toast.error(message);
        } finally {
            setGenerating(false);
        }
    };

    const reset = () => {
        setRoadmap(null);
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
                        <GraduationCap size={22} className="text-brand-400" />

                        <h1 className="text-2xl font-bold text-white">
                            Learning Roadmap
                        </h1>
                    </div>

                    <p className="text-sm text-slate-400 mt-1">
                        Get a personalized learning path based on your resume and
                        target career.
                    </p>
                </div>

                {roadmap && (
                    <button
                        onClick={reset}
                        className="btn-ghost text-sm py-2 px-4 flex items-center gap-2"
                    >
                        <RefreshCw size={14} />
                        New Roadmap
                    </button>
                )}
            </div>

            {/* Form */}
            {!roadmap && (
                <section className="rounded-2xl border border-navy-700 bg-navy-850/60 p-5">
                    <div className="flex items-center gap-2 mb-5">
                        <Sparkles size={18} className="text-brand-400" />

                        <div>
                            <h2 className="text-base font-semibold text-white">
                                Build Your Roadmap
                            </h2>

                            <p className="text-xs text-slate-500 mt-0.5">
                                AI will compare your current profile with your target
                                career.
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
                                <div className="flex items-center gap-2 text-sm text-slate-400 py-3">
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
                        </div>

                        {/* Target role */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Target Role
                            </label>

                            <input
                                value={targetRole}
                                onChange={(e) => setTargetRole(e.target.value)}
                                placeholder="e.g. Java Backend Developer"
                                className="w-full rounded-xl border border-navy-600 bg-navy-900 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:border-brand-500"
                            />

                            <p className="text-xs text-slate-500 mt-2">
                                Be specific for a more useful roadmap.
                            </p>
                        </div>

                        {/* Selected resume */}
                        {selectedResume && (
                            <div className="flex items-center gap-3 rounded-xl border border-navy-700 bg-navy-900/50 p-4">
                                <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center">
                                    <FileText size={18} className="text-brand-400" />
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-white">
                                        {selectedResume.originalFileName ||
                                            selectedResume.fileName ||
                                            `Resume #${selectedResume.id}`}
                                    </p>

                                    <p className="text-xs text-slate-500 mt-1">
                                        Ready for personalized roadmap generation
                                    </p>
                                </div>
                            </div>
                        )}

                        <button
                            onClick={generateRoadmap}
                            disabled={
                                generating ||
                                loadingResumes ||
                                !selectedResumeId ||
                                !targetRole.trim()
                            }
                            className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {generating ? (
                                <>
                                    <Loader2 size={17} className="animate-spin" />
                                    Building Roadmap...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={17} />
                                    Generate Roadmap
                                </>
                            )}
                        </button>
                    </div>
                </section>
            )}

            {/* Error */}
            {error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                    <p className="text-sm text-red-300">{error}</p>
                </div>
            )}

            {/* Loading */}
            {generating && (
                <div className="rounded-2xl border border-brand-500/20 bg-brand-500/5 py-14 flex flex-col items-center">
                    <Sparkles
                        size={28}
                        className="text-brand-400 animate-pulse mb-4"
                    />

                    <p className="text-white font-medium">
                        Building your personalized roadmap...
                    </p>

                    <p className="text-sm text-slate-500 mt-1">
                        AI is evaluating your current skills and target role.
                    </p>
                </div>
            )}

            {/* Results */}
            {roadmap && !generating && (
                <>
                    {/* Complete */}
                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 flex items-center gap-2">
                        <CheckCircle2
                            size={18}
                            className="text-emerald-400"
                        />

                        <div>
                            <p className="text-sm font-semibold text-white">
                                Personalized Roadmap Ready
                            </p>

                            <p className="text-xs text-slate-500">
                                Generated specifically for your target career.
                            </p>
                        </div>
                    </div>

                    {/* Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="rounded-2xl border border-navy-700 bg-navy-850/60 p-5">
                            <p className="text-xs text-slate-500">
                                Current Level
                            </p>

                            <p className="text-lg font-semibold text-white mt-2">
                                {roadmap.currentLevel || "Not specified"}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-navy-700 bg-navy-850/60 p-5">
                            <p className="text-xs text-slate-500">
                                Target Role
                            </p>

                            <p className="text-lg font-semibold text-white mt-2">
                                {roadmap.targetRole || targetRole}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-navy-700 bg-navy-850/60 p-5">
                            <p className="text-xs text-slate-500">
                                Estimated Completion
                            </p>

                            <p className="text-lg font-semibold text-brand-400 mt-2">
                                {roadmap.estimatedCompletion || "Not specified"}
                            </p>
                        </div>
                    </div>

                    {/* Roadmap */}
                    <section className="rounded-2xl border border-navy-700 bg-navy-850/60 p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <BookOpen size={19} className="text-brand-400" />

                            <div>
                                <h2 className="text-base font-semibold text-white">
                                    Your Learning Path
                                </h2>

                                <p className="text-xs text-slate-500 mt-0.5">
                                    Follow these steps in order to progress toward your
                                    target role.
                                </p>
                            </div>
                        </div>

                        {roadmap.roadmap?.length ? (
                            <div>
                                {roadmap.roadmap.map((step, index) => (
                                    <RoadmapStep
                                        key={`${step.step}-${index}`}
                                        step={step}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-500">
                                No roadmap steps were returned.
                            </p>
                        )}
                    </section>

                    {/* CTA */}
                    <div className="flex justify-center">
                        <button
                            onClick={reset}
                            className="btn-ghost flex items-center gap-2"
                        >
                            <RefreshCw size={15} />
                            Create Another Roadmap
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}