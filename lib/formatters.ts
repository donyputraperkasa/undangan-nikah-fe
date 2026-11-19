import type { RSVPType } from "@/types/rsvp.type";
import type { WishType } from "@/types/wishes.type";

export function formatDate(date: string) {
    return new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(date));
}

export function formatTime(time: string) {
    return new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(time));
}

export function formatDashboardDate(dateStr?: string) {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return isNaN(d.getTime())
        ? dateStr
        : new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(d);
}

function triggerCsvDownload(filename: string, rows: string[][]) {
    const csvContent = "\uFEFF" + rows
        .map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
        .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

export function downloadWishesCsv(wishes: WishType[]) {
    const rows: string[][] = [["No", "Nama Tamu", "Ucapan & Doa", "Waktu"]];
    wishes.forEach((w, i) => {
        rows.push([
            String(i + 1),
            w.name || w.guestName || "Tamu Undangan",
            w.message || "",
            formatDashboardDate(w.createdAt),
        ]);
    });
    triggerCsvDownload(`rekap-ucapan-${new Date().toISOString().slice(0, 10)}.csv`, rows);
}

export function downloadRsvpsCsv(rsvps: RSVPType[]) {
    const rows: string[][] = [["No", "Nama Tamu", "Status Kehadiran", "Jumlah Tamu", "Waktu Konfirmasi"]];
    rsvps.forEach((r, i) => {
        const hadir = r.attendance === "attending" || r.attendance === "hadir";
        rows.push([
            String(i + 1),
            r.name || r.guestName || "Tamu Undangan",
            hadir ? "Akan Hadir" : "Berhalangan",
            String(r.totalGuest || 1),
            formatDashboardDate(r.createdAt),
        ]);
    });
    triggerCsvDownload(`rekap-rsvp-${new Date().toISOString().slice(0, 10)}.csv`, rows);
}
