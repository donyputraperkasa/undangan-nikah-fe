import { CalendarDays } from "lucide-react";
import { invitationList } from "@/data/invitations";
import type { DashboardEventFilterProps } from "@/types/dashboard.type";

export default function DashboardEventFilter({
    selectedSlug,
    onSelect,
}: DashboardEventFilterProps) {
    return (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E6DCCE] bg-white/80 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A67C52] mr-1">
                <CalendarDays size={14} /> Acara:
            </span>
            <button
                type="button"
                onClick={() => onSelect("all")}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${selectedSlug === "all" ? "bg-[#5B4B8A] text-white shadow-sm" : "bg-[#FAF4EB] text-[#6B5E78] hover:text-[#2E335B]"}`}
            >
                Semua Acara
            </button>
            {invitationList.map((inv) => (
                <button
                    key={inv.slug}
                    type="button"
                    onClick={() => onSelect(inv.slug)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${selectedSlug === inv.slug ? "bg-[#5B4B8A] text-white shadow-sm" : "bg-[#FAF4EB] text-[#6B5E78] hover:text-[#2E335B]"}`}
                >
                    {inv.coverTitle} ({inv.shortDate})
                </button>
            ))}
        </div>
    );
}
