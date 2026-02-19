"use client";

import { useState, useRef, useEffect } from "react";

interface Props {
    onClose: () => void;
}

export default function BirdExpertModal({ onClose }: Props) {
    const [problem, setProblem] = useState("");
    const [advice, setAdvice] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Focus textarea on mount
    useEffect(() => { textareaRef.current?.focus(); }, []);

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [onClose]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!problem.trim() || loading) return;

        setLoading(true);
        setAdvice("");
        setError("");

        try {
            const res = await fetch("/api/bird-advisor", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ problem }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Unknown error");
            setAdvice(data.advice);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    return (
        /* Backdrop */
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            {/* Panel */}
            <div
                className="relative w-full max-w-2xl rounded-2xl border border-white/10 flex flex-col overflow-hidden animate-fade-up"
                style={{ background: "#0b1118", maxHeight: "90vh" }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center">
                            <span className="text-lg leading-none">🤖</span>
                        </div>
                        <div>
                            <h2 className="text-white font-bold text-base leading-tight">Bird Expert AI</h2>
                            <p className="text-slate-500 text-xs">Powered by Gemini · Vendor-aware advice</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/8 transition-all"
                        aria-label="Close"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Scrollable body */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                    {/* Input form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
                                Describe your bird problem
                            </label>
                            <textarea
                                ref={textareaRef}
                                id="bird-problem-input"
                                value={problem}
                                onChange={(e) => setProblem(e.target.value)}
                                placeholder="e.g. We have a large pigeon infestation on our warehouse loading docks in Denver. They're roosting in the steel rafters and contaminating product below. We need a compliant, long-term solution..."
                                rows={5}
                                className="search-input w-full px-4 py-3 rounded-xl text-sm resize-none leading-relaxed"
                            />
                            <p className="text-slate-600 text-xs mt-1.5">
                                Include your facility type, bird species (if known), location, and any constraints.
                            </p>
                        </div>

                        <button
                            id="get-ai-advice-btn"
                            type="submit"
                            disabled={!problem.trim() || loading}
                            className="btn-cta w-full py-3 rounded-xl text-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            <span className="flex items-center justify-center gap-2">
                                {loading ? (
                                    <>
                                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Consulting the experts…
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                        Get Expert Advice
                                    </>
                                )}
                            </span>
                        </button>
                    </form>

                    {/* Error */}
                    {error && (
                        <div className="flex items-start gap-2.5 p-4 rounded-xl border border-red-500/20 bg-red-500/8 text-red-400 text-sm">
                            <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    {/* AI Advice */}
                    {advice && (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 overflow-hidden">
                            {/* Advice header */}
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-emerald-500/15">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-em" />
                                <span className="text-emerald-400 text-xs font-semibold uppercase tracking-widest">
                                    AI Recommendation
                                </span>
                            </div>
                            {/* Advice text — lightweight markdown render */}
                            <div className="px-5 py-4 text-slate-300 text-sm leading-relaxed space-y-2">
                                {advice.split("\n").map((line, i) => {
                                    const headerMatch = line.match(/^\*\*(.+)\*\*$/);
                                    if (headerMatch) return (
                                        <p key={i} className="text-white font-semibold text-xs uppercase tracking-widest pt-2 pb-0.5 border-b border-white/8">
                                            {headerMatch[1]}
                                        </p>
                                    );
                                    if (!line.trim()) return <div key={i} className="h-0.5" />;
                                    const parts = line.split(/\*\*(.+?)\*\*/g);
                                    return (
                                        <p key={i}>
                                            {parts.map((part, j) =>
                                                j % 2 === 1
                                                    ? <strong key={j} className="text-white font-semibold">{part}</strong>
                                                    : part
                                            )}
                                        </p>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-3 border-t border-white/5 flex items-center gap-2">
                    <svg className="w-3 h-3 text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-slate-600 text-xs">
                        AI advice is for reference only. Always verify licensing requirements with your local authority.
                    </p>
                </div>
            </div>
        </div>
    );
}
