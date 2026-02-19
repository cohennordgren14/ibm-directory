"use client";

import { useState, useMemo } from "react";
import vendorsData from "./vendors.json";
import VendorCard from "@/components/VendorCard";
import BirdExpertModal from "@/components/BirdExpertModal";

type Vendor = {
  name: string;
  website: string;
  phone: string | null;
  search_query: string;
  mentions_pesticide_license: boolean;
  mentions_bird_exclusion: boolean;
  notes: string;
};

const vendors: Vendor[] = vendorsData as Vendor[];
const totalVerified = vendors.filter((v) => v.mentions_pesticide_license).length;
const totalExclusion = vendors.filter((v) => v.mentions_bird_exclusion).length;

export default function Home() {
  const [query, setQuery] = useState("");
  const [filterVerified, setFilterVerified] = useState(false);
  const [filterExclusion, setFilterExclusion] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return vendors.filter((v) => {
      const matchQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.notes.toLowerCase().includes(q) ||
        v.website.toLowerCase().includes(q);
      return (
        matchQuery &&
        (!filterVerified || v.mentions_pesticide_license) &&
        (!filterExclusion || v.mentions_bird_exclusion)
      );
    });
  }, [query, filterVerified, filterExclusion]);

  const hasFilters = query || filterVerified || filterExclusion;

  return (
    <>
      <div className="bg-noise relative">
        {/* ── Nav ─────────────────────────────── */}
        <nav className="nav-bar sticky top-0 z-50 px-6 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center">
                <span className="text-base leading-none">🪶</span>
              </div>
              <div>
                <span className="font-bold text-white text-sm tracking-tight">IBM</span>
                <span className="text-slate-500 text-sm"> · Directory</span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4 text-xs">
              <div className="status-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-em" />
                <span className="text-emerald-300 font-medium">Live Directory</span>
              </div>
              <span className="text-slate-500">{vendors.length} Vendors</span>
              <span className="w-px h-4 bg-white/10" />
              <span className="text-emerald-400 font-medium">{totalVerified} Licensed</span>
              <span className="w-px h-4 bg-white/10" />
              <button
                id="bird-expert-ai-btn"
                onClick={() => setAiOpen(true)}
                className="btn-cta flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
              >
                <span>🤖</span>
                <span>Bird Expert AI</span>
              </button>
            </div>
          </div>
        </nav>

        <main className="relative z-10">
          {/* ── Hero ────────────────────────────── */}
          <section className="hero-bg grid-dots relative overflow-hidden">
            {/* Subtle grid fade */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#060a0f] pointer-events-none" />

            <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/8 mb-8 animate-fade-up">
                <svg className="w-3 h-3 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944z" clipRule="evenodd" />
                </svg>
                <span className="text-emerald-300 text-xs font-semibold tracking-wide uppercase">
                  US Commercial &amp; Industrial
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-5 animate-fade-up animate-delay-1">
                <span className="gradient-text-white">Industrial Bird</span>
                <br />
                <span className="gradient-text-em">Mitigation</span>
                <span className="gradient-text-white"> Directory</span>
              </h1>

              <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up animate-delay-2">
                Enterprise-grade vendor intelligence for commercial bird exclusion and
                netting contractors — sourced, verified, and ready to quote.
              </p>

              {/* Search */}
              <div className="relative max-w-2xl mx-auto animate-fade-up animate-delay-3">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  id="vendor-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search vendors by name, specialty, or service…"
                  className="search-input w-full pl-11 pr-4 py-4 rounded-xl text-sm"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute inset-y-0 right-4 flex items-center text-slate-500 hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* ── Stats ───────────────────────────── */}
          <section className="max-w-7xl mx-auto px-6 -mt-2 pb-10">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Total Vendors", value: vendors.length, color: "text-white" },
                { label: "Pesticide Licensed", value: totalVerified, color: "text-emerald-400" },
                { label: "Bird Exclusion", value: totalExclusion, color: "text-emerald-300" },
              ].map(({ label, value, color }) => (
                <div key={label} className="stat-block rounded-xl p-5 text-center">
                  <p className={`text-3xl font-black ${color} tabular-nums`}>{value}</p>
                  <p className="text-slate-500 text-xs mt-1.5 uppercase tracking-widest font-medium">{label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Filters + Grid ───────────────────── */}
          <section className="max-w-7xl mx-auto px-6 pb-28">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-6 flex-wrap border-b border-white/5 pb-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-slate-500 text-xs uppercase tracking-widest font-semibold mr-1">Filter</span>
                <button
                  id="filter-verified"
                  onClick={() => setFilterVerified((v) => !v)}
                  className={`chip text-xs font-medium px-3 py-1.5 rounded-lg ${filterVerified ? "chip-active" : ""}`}
                >
                  🛡 Pesticide Licensed
                </button>
                <button
                  id="filter-exclusion"
                  onClick={() => setFilterExclusion((v) => !v)}
                  className={`chip text-xs font-medium px-3 py-1.5 rounded-lg ${filterExclusion ? "chip-active" : ""}`}
                >
                  🕸 Bird Exclusion
                </button>
                {hasFilters && (
                  <button
                    id="clear-filters"
                    onClick={() => { setQuery(""); setFilterVerified(false); setFilterExclusion(false); }}
                    className="text-xs text-slate-600 hover:text-slate-400 transition-colors px-2 py-1.5"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500 font-mono">
                {filtered.length}/{vendors.length} vendors
              </p>
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((vendor, i) => (
                  <VendorCard key={vendor.name} vendor={vendor} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-28">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/8 border border-emerald-500/15 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <p className="text-slate-400 font-semibold">No vendors match your criteria</p>
                <p className="text-slate-600 text-sm mt-1">Try adjusting your search or clearing filters</p>
              </div>
            )}
          </section>
        </main>

        {/* ── Footer ──────────────────────────── */}
        <footer className="border-t border-white/5 py-8 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-em" />
              <span className="text-slate-600 text-xs">Industrial Bird Mitigation Directory</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                id="bird-expert-ai-footer-btn"
                onClick={() => setAiOpen(true)}
                className="btn-cta flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
              >
                <span>🤖</span>
                <span>Bird Expert AI</span>
              </button>
              <p className="text-slate-700 text-xs">Data sourced from public web listings · {new Date().getFullYear()}</p>
            </div>
          </div>
        </footer>
      </div>

      {/* ── AI Modal ────────────────────────── */}
      {aiOpen && <BirdExpertModal onClose={() => setAiOpen(false)} />}
    </>
  );
}
