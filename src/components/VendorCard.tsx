type Vendor = {
    name: string;
    website: string;
    phone: string | null;
    search_query: string;
    mentions_pesticide_license: boolean;
    mentions_bird_exclusion: boolean;
    notes: string;
};

function getDomain(url: string) {
    try { return new URL(url).hostname.replace("www.", ""); }
    catch { return url; }
}

function getInitials(name: string) {
    return name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();
}

function getCategoryLabel(vendor: Vendor) {
    return vendor.search_query.includes("netting")
        ? "Netting Contractor"
        : "Mitigation Specialist";
}

// Deterministic avatar color based on company name
const AVATAR_COLORS = [
    "from-emerald-600 to-teal-700",
    "from-teal-600 to-cyan-700",
    "from-emerald-700 to-green-800",
    "from-cyan-600 to-emerald-700",
    "from-green-600 to-emerald-700",
];

function getAvatarColor(name: string) {
    const code = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
    return AVATAR_COLORS[code % AVATAR_COLORS.length];
}

export default function VendorCard({
    vendor,
    index,
}: {
    vendor: Vendor;
    index: number;
}) {
    const delay = `${(index % 6) * 55}ms`;

    return (
        <article
            className="vendor-card rounded-2xl flex flex-col animate-fade-up"
            style={{ animationDelay: delay }}
        >
            {/* ── Card header ── */}
            <div className="p-5 flex flex-col gap-4 flex-1">
                {/* Top row: avatar + name + verified */}
                <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getAvatarColor(vendor.name)} flex items-center justify-center shrink-0 border border-white/10`}
                    >
                        <span className="text-white text-xs font-bold tracking-tight">
                            {getInitials(vendor.name)}
                        </span>
                    </div>

                    {/* Name + category */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                                <h2 className="text-white font-semibold text-sm leading-snug truncate">
                                    {vendor.name}
                                </h2>
                                <p className="text-slate-500 text-xs mt-0.5">{getCategoryLabel(vendor)}</p>
                            </div>
                            {vendor.mentions_pesticide_license && (
                                <span className="badge-verified shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md whitespace-nowrap">
                                    <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clipRule="evenodd" />
                                    </svg>
                                    Verified
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                    {vendor.mentions_bird_exclusion && (
                        <span className="tag-em text-[11px] font-medium px-2 py-0.5 rounded-md">
                            Bird Exclusion
                        </span>
                    )}
                    {vendor.mentions_pesticide_license && (
                        <span className="tag-em text-[11px] font-medium px-2 py-0.5 rounded-md">
                            Pesticide Licensed
                        </span>
                    )}
                    {!vendor.mentions_pesticide_license && (
                        <span className="tag-slate text-[11px] font-medium px-2 py-0.5 rounded-md">
                            Non-Chemical Methods
                        </span>
                    )}
                </div>

                {/* Notes */}
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                    {vendor.notes}
                </p>
            </div>

            {/* ── Card footer ── */}
            <div className="border-t border-white/5 px-5 py-4 flex flex-col gap-3">
                {/* Contact row */}
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <a
                        href={vendor.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors min-w-0 truncate group"
                    >
                        <svg className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        <span className="truncate font-mono">{getDomain(vendor.website)}</span>
                    </a>

                    {vendor.phone && (
                        <>
                            <span className="w-px h-3 bg-white/8 shrink-0" />
                            <a
                                href={`tel:${vendor.phone}`}
                                className="flex items-center gap-1.5 hover:text-slate-300 transition-colors shrink-0"
                            >
                                <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                {vendor.phone}
                            </a>
                        </>
                    )}
                </div>

                {/* CTA */}
                <a
                    href={vendor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cta block text-center text-xs py-2.5 rounded-lg"
                >
                    <span>Request Quote →</span>
                </a>
            </div>
        </article>
    );
}
