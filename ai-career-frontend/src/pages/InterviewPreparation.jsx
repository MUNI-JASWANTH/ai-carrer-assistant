import { useEffect, useState } from "react";
import {
    BrainCircuit,
    FileText,
    Sparkles,
    Loader2,
    CircleCheck,
    ChevronDown,
    RefreshCw,
    MessageSquare,
    BookOpen,
} from "lucide-react";
import toast from "react-hot-toast";

import { resumeApi, aiApi } from "../api/client";

export default function InterviewPreparation() {
    const [resumes, setResumes] = useState([]);
    const [selectedResume, setSelectedResume] = useState("");
    const [jobRole, setJobRole] = useState("Java Backend Developer");
    const [numberOfQuestions, setNumberOfQuestions] = useState(5);

    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingResumes, setLoadingResumes] = useState(true);

    useEffect(() => {
        loadResumes();
    }, []);

    const loadResumes = async () => {
        setLoadingResumes(true);

        try {
            const data = await resumeApi.getMyResumes();

            const resumeList = Array.isArray(data)
                ? data
                : data?.content || data?.resumes || [];

            setResumes(resumeList);

            if (resumeList.length > 0) {
                setSelectedResume(String(resumeList[0].id));
            }
        } catch (error) {
            console.error("Failed to load resumes:", error);
            toast.error("Failed to load your resumes.");
        } finally {
            setLoadingResumes(false);
        }
    };

    const generateQuestions = async () => {
        if (!selectedResume) {
            toast.error("Please select a resume.");
            return;
        }

        if (!jobRole.trim()) {
            toast.error("Please enter a target job role.");
            return;
        }

        const count = Number(numberOfQuestions);

        if (count < 5 || count > 30) {
            toast.error("Number of questions must be between 5 and 30.");
            return;
        }

        setLoading(true);
        setQuestions([]);

        try {
            const payload = {
                resumeId: Number(selectedResume),
                jobRole: jobRole.trim(),
                numberOfQuestions: count,
            };

            console.log("Interview request:", payload);

            const data = await aiApi.interviewQuestions(payload);

            console.log("Interview response:", data);

            const generatedQuestions =
                data?.questions ||
                data?.data?.questions ||
                [];

            if (!generatedQuestions.length) {
                throw new Error("No interview questions were returned.");
            }

            setQuestions(generatedQuestions);

            toast.success("Interview questions generated successfully.");
        } catch (error) {
            console.error(
                "Failed to generate interview questions:",
                error?.response?.data || error
            );

            const backendMessage =
                error?.response?.data?.message ||
                error?.response?.data?.error;

            toast.error(
                backendMessage || "Failed to generate interview questions."
            );
        } finally {
            setLoading(false);
        }
    };

    const difficultyClass = (difficulty) => {
        const value = difficulty?.toLowerCase();

        if (value === "easy") {
            return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
        }

        if (value === "hard") {
            return "text-red-400 bg-red-500/10 border-red-500/20";
        }

        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    };

    return (
        <div className="min-h-full px-4 sm:px-6 lg:px-8 py-8">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                            <BrainCircuit
                                size={28}
                                className="text-brand-400"
                            />
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold text-white">
                                Interview Preparation
                            </h1>

                            <p className="text-slate-400 mt-1">
                                Generate AI-powered interview questions tailored to your
                                resume and target role.
                            </p>
                        </div>
                    </div>

                    {questions.length > 0 && (
                        <button
                            onClick={() => setQuestions([])}
                            className="btn-ghost flex items-center gap-2"
                        >
                            <RefreshCw size={15} />
                            New Interview Set
                        </button>
                    )}
                </div>

                {/* Generator Card */}
                <div className="card p-6 mb-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-ai-500/10 flex items-center justify-center">
                            <Sparkles
                                size={20}
                                className="text-ai-400"
                            />
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-white">
                                Create Interview Set
                            </h2>

                            <p className="text-sm text-slate-500">
                                AI will use your selected resume to personalize the
                                questions.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                        {/* Resume */}
                        <div>
                            <label className="label">
                                Resume
                            </label>

                            <div className="relative">
                                <FileText
                                    size={17}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                                />

                                <select
                                    value={selectedResume}
                                    onChange={(e) =>
                                        setSelectedResume(e.target.value)
                                    }
                                    disabled={loadingResumes || loading}
                                    className="input pl-11 appearance-none"
                                >
                                    <option value="">
                                        {loadingResumes
                                            ? "Loading resumes..."
                                            : resumes.length === 0
                                                ? "No resumes found"
                                                : "Select resume"}
                                    </option>

                                    {resumes.map((resume) => (
                                        <option
                                            key={resume.id}
                                            value={resume.id}
                                        >
                                            {resume.originalFileName ||
                                                resume.fileName ||
                                                resume.name ||
                                                `Resume #${resume.id}`}
                                        </option>
                                    ))}
                                </select>

                                <ChevronDown
                                    size={16}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                                />
                            </div>
                        </div>

                        {/* Job Role */}
                        <div>
                            <label className="label">
                                Target Job Role
                            </label>

                            <input
                                type="text"
                                value={jobRole}
                                onChange={(e) =>
                                    setJobRole(e.target.value)
                                }
                                disabled={loading}
                                placeholder="e.g. Java Backend Developer"
                                className="input"
                            />
                        </div>

                        {/* Number of Questions */}
                        <div>
                            <label className="label">
                                Number of Questions
                            </label>

                            <div className="relative">
                                <select
                                    value={numberOfQuestions}
                                    onChange={(e) =>
                                        setNumberOfQuestions(
                                            Number(e.target.value)
                                        )
                                    }
                                    disabled={loading}
                                    className="input appearance-none"
                                >
                                    <option value={5}>5 questions</option>
                                    <option value={10}>10 questions</option>
                                    <option value={15}>15 questions</option>
                                    <option value={20}>20 questions</option>
                                    <option value={25}>25 questions</option>
                                    <option value={30}>30 questions</option>
                                </select>

                                <ChevronDown
                                    size={16}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Generate */}
                    <div className="mt-6">
                        <button
                            onClick={generateQuestions}
                            disabled={
                                loading ||
                                loadingResumes ||
                                !selectedResume ||
                                !jobRole.trim()
                            }
                            className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2
                                        size={17}
                                        className="animate-spin"
                                    />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={17} />
                                    Generate Questions
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Results */}
                {questions.length > 0 ? (
                    <div className="space-y-5">

                        {/* Result header */}
                        <div className="card p-5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                    <CircleCheck
                                        size={21}
                                        className="text-emerald-400"
                                    />
                                </div>

                                <div>
                                    <h2 className="text-lg font-semibold text-white">
                                        Interview Set Ready
                                    </h2>

                                    <p className="text-sm text-slate-500">
                                        {questions.length} questions generated for{" "}
                                        <span className="text-slate-300">
                      {jobRole}
                    </span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Questions */}
                        <div className="space-y-4">
                            {questions.map((item, index) => (
                                <div
                                    key={`${item.question}-${index}`}
                                    className="card p-6"
                                >
                                    <div className="flex items-start gap-4">

                                        {/* Number */}
                                        <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-brand-400 font-bold">
                        {index + 1}
                      </span>
                                        </div>

                                        <div className="flex-1 min-w-0">

                                            {/* Tags */}
                                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                                {item.topic && (
                                                    <span className="badge-blue">
                            {item.topic}
                          </span>
                                                )}

                                                {item.difficulty && (
                                                    <span
                                                        className={`px-2.5 py-1 rounded-lg border text-xs font-medium ${difficultyClass(
                                                            item.difficulty
                                                        )}`}
                                                    >
                            {item.difficulty}
                          </span>
                                                )}
                                            </div>

                                            {/* Question */}
                                            <h3 className="text-base sm:text-lg font-medium text-white leading-relaxed">
                                                {item.question}
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Preparation tip */}
                        <div className="card p-6 border-brand-500/20 bg-brand-500/5">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                                    <BookOpen
                                        size={20}
                                        className="text-brand-400"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-white font-semibold mb-1">
                                        Interview preparation tip
                                    </h3>

                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Don't just memorize answers. Practice explaining
                                        the projects, technologies, and decisions mentioned
                                        in your resume. Be prepared to discuss why you
                                        chose a particular approach and what trade-offs you
                                        considered.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Empty state */
                    <div className="card min-h-[300px] flex items-center justify-center">
                        <div className="text-center max-w-lg px-6">
                            <div className="w-18 h-18 mx-auto rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-5">
                                <MessageSquare
                                    size={34}
                                    className="text-brand-400"
                                />
                            </div>

                            <h2 className="text-xl font-semibold text-white">
                                Ready for your interview?
                            </h2>

                            <p className="text-slate-500 mt-2 leading-relaxed">
                                Select your resume, enter the role you're targeting,
                                and let AI generate personalized interview questions.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}