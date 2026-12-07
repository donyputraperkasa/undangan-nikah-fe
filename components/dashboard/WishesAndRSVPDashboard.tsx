"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, RefreshCw, MessageSquare, CalendarCheck, AlertCircle, Download } from "lucide-react";
import { getWishes } from "@/services/wishes.service";
import { getRSVPs } from "@/services/rsvp.service";
import { invitationList } from "@/data/invitations";
import { filterByDateRange } from "@/lib/utils";
import { downloadRsvpsCsv, downloadWishesCsv, formatDashboardDate } from "@/lib/formatters";
import type { WishType } from "@/types/wishes.type";
import type { RSVPType } from "@/types/rsvp.type";
import type { DashboardTab, RSVPFilterStatus } from "@/types/dashboard.type";
import DashboardStats from "./DashboardStats";
import DashboardEventFilter from "./DashboardEventFilter";
import WishesList from "./WishesList";
import RSVPTable from "./RSVPTable";

const toArray = <T,>(d: unknown): T[] => (Array.isArray(d) ? d : Array.isArray((d as { data?: T[] })?.data) ? (d as { data: T[] }).data : []);

export default function WishesAndRSVPDashboard() {
    const [activeTab, setActiveTab] = useState<DashboardTab>("wishes");
    const [eventFilter, setEventFilter] = useState<string>("all");
    const [wishes, setWishes] = useState<WishType[]>([]);
    const [rsvps, setRsvps] = useState<RSVPType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [rsvpFilter, setRsvpFilter] = useState<RSVPFilterStatus>("all");

    const applyResults = useCallback((wRes: PromiseSettledResult<unknown>, rRes: PromiseSettledResult<unknown>) => {
        if (wRes.status === "fulfilled") setWishes(toArray<WishType>(wRes.value));
        if (rRes.status === "fulfilled") setRsvps(toArray<RSVPType>(rRes.value));
        if (wRes.status === "rejected" && rRes.status === "rejected") setError("Gagal memuat data dari server backend. Pastikan server backend sedang aktif.");
        setLoading(false);
    }, []);

    const handleRefresh = useCallback(() => {
        setLoading(true);
        setError(null);
        void Promise.allSettled([getWishes(), getRSVPs()]).then(([w, r]) => applyResults(w, r));
    }, [applyResults]);

    useEffect(() => {
        let active = true;
        void Promise.allSettled([getWishes(), getRSVPs()]).then(([w, r]) => { if (active) applyResults(w, r); });
        return () => { active = false; };
    }, [applyResults]);

    const selectedInv = useMemo(() => invitationList.find((inv) => inv.slug === eventFilter), [eventFilter]);
    const eventWishes = useMemo(() => filterByDateRange(wishes, selectedInv?.wishesSince, selectedInv?.wishesUntil), [wishes, selectedInv]);
    const eventRsvps = useMemo(() => filterByDateRange(rsvps, selectedInv?.wishesSince, selectedInv?.wishesUntil), [rsvps, selectedInv]);

    const stats = useMemo(() => {
        const attending = eventRsvps.filter((r) => r.attendance === "attending" || r.attendance === "hadir");
        const notAttending = eventRsvps.filter((r) => r.attendance === "not-attending" || r.attendance === "tidak hadir");
        const totalGuestsAttending = attending.reduce((acc, c) => acc + (Number(c.totalGuest) || 1), 0);
        return { totalWishes: eventWishes.length, totalAttending: attending.length, totalNotAttending: notAttending.length, totalGuestsAttending };
    }, [eventWishes, eventRsvps]);

    const filteredWishes = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return !q ? eventWishes : eventWishes.filter((w) => (w.name || w.guestName || "").toLowerCase().includes(q) || (w.message || "").toLowerCase().includes(q));
    }, [eventWishes, searchQuery]);

    const filteredRSVPs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return eventRsvps.filter((r) => {
            const isAttending = r.attendance === "attending" || r.attendance === "hadir";
            if ((rsvpFilter === "attending" && !isAttending) || (rsvpFilter === "not-attending" && isAttending)) return false;
            return !q || (r.name || r.guestName || "").toLowerCase().includes(q);
        });
    }, [eventRsvps, rsvpFilter, searchQuery]);

    return (
        <div className="space-y-6">
            <DashboardEventFilter selectedSlug={eventFilter} onSelect={setEventFilter} />
            <DashboardStats {...stats} />
            {error && <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-sm text-amber-900"><AlertCircle size={20} className="shrink-0 text-amber-600" /> <span>{error}</span></div>}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#E6DCCE] pb-4">
                <div className="flex gap-2">
                    <button type="button" onClick={() => { setActiveTab("wishes"); setSearchQuery(""); }} className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-all ${activeTab === "wishes" ? "bg-[#5B4B8A] text-white shadow-md shadow-[#5B4B8A]/20" : "bg-white/80 text-[#6B5E78] hover:bg-white hover:text-[#2E335B]"}`}>
                        <MessageSquare size={17} /> <span>Ucapan &amp; Doa ({eventWishes.length})</span>
                    </button>
                    <button type="button" onClick={() => { setActiveTab("rsvp"); setSearchQuery(""); }} className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-all ${activeTab === "rsvp" ? "bg-[#5B4B8A] text-white shadow-md shadow-[#5B4B8A]/20" : "bg-white/80 text-[#6B5E78] hover:bg-white hover:text-[#2E335B]"}`}>
                        <CalendarCheck size={17} /> <span>Daftar RSVP ({eventRsvps.length})</span>
                    </button>
                </div>
                <div className="flex items-center gap-2">
                    <button type="button" onClick={() => activeTab === "wishes" ? downloadWishesCsv(eventWishes) : downloadRsvpsCsv(eventRsvps)} disabled={activeTab === "wishes" ? eventWishes.length === 0 : eventRsvps.length === 0} className="inline-flex items-center gap-2 rounded-2xl border border-[#E6DCCE] bg-white px-4 py-2.5 text-xs font-semibold text-[#5B4B8A] transition hover:border-[#5B4B8A] hover:bg-[#FAF4EB] disabled:opacity-45">
                        <Download size={14} /> <span>Download CSV ({activeTab === "wishes" ? "Ucapan" : "RSVP"})</span>
                    </button>
                    <button type="button" onClick={handleRefresh} disabled={loading} className="inline-flex items-center gap-2 rounded-2xl border border-[#E6DCCE] bg-white px-4 py-2.5 text-xs font-semibold text-[#6B5E78] transition hover:border-[#5B4B8A] hover:text-[#5B4B8A] disabled:opacity-50">
                        <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> <span>{loading ? "Memuat..." : "Refresh"}</span>
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A89B8E]" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={activeTab === "wishes" ? "Cari nama atau isi ucapan..." : "Cari nama tamu RSVP..."} className="h-12 w-full rounded-2xl border border-[#E6DCCE] bg-white/90 pl-11 pr-4 text-sm text-[#2E335B] placeholder:text-[#A89B8E] outline-none transition focus:border-[#5B4B8A] focus:ring-4 focus:ring-[#5B4B8A]/10" />
                </div>
                {activeTab === "rsvp" && (
                    <div className="flex items-center gap-2 self-start sm:self-auto">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#A67C52] mr-1">Status:</span>
                        {(["all", "attending", "not-attending"] as const).map((f) => (
                            <button key={f} type="button" onClick={() => setRsvpFilter(f)} className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${rsvpFilter === f ? "bg-[#2E335B] text-white" : "bg-white/80 text-[#6B5E78] hover:bg-white"}`}>
                                {f === "all" ? "Semua" : f === "attending" ? "Hadir" : "Berhalangan"}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {activeTab === "wishes" ? <WishesList loading={loading} totalCount={eventWishes.length} wishes={filteredWishes} searchQuery={searchQuery} formatDate={formatDashboardDate} /> : <RSVPTable loading={loading} totalCount={eventRsvps.length} rsvps={filteredRSVPs} searchQuery={searchQuery} formatDate={formatDashboardDate} />}
        </div>
    );
}
