import { CalendarDays } from "lucide-react";
import { invitationList } from "@/data/invitations";
import type { DashboardEventFilterProps } from "@/types/dashboard.type";

const filterOptions = [
    { slug: "all", label: "Semua Acara" },
    ...invitationList.map((inv) => ({ slug: inv.slug, label: `${inv.coverTitle} (${inv.shortDate})` })),
];

export default function DashboardEventFilter({
    selectedSlug,
    onSelect,
}: DashboardEventFilterProps) {
    return (
        <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#E6DCCE] bg-white/80 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A67C52] mr-1">
                <CalendarDays size={15} /> Acara:
            </span>
            {filterOptions.map((option) => (
                <button
                    key={option.slug}
                    type="button"
                    onClick={() => onSelect(option.slug)}
                    className={`rounded-2xl px-5 py-3 text-sm font-semibold transition-all ${
                        selectedSlug === option.slug
                            ? "bg-[#5B4B8A] text-white shadow-md shadow-[#5B4B8A]/20"
                            : "bg-[#FAF4EB] text-[#6B5E78] hover:bg-[#EFE8DD] hover:text-[#2E335B]"
                    }`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}
