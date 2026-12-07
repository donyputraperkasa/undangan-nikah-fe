import type { WishType } from "@/types/wishes.type";

export function cn(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(" ");
}

export function scrollToSection(sectionId: string) {
    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
        });
    }
}

export function truncateText(text: string, maxLength: number) {
    if (text.length <= maxLength) {
        return text;
    }

    return `${text.slice(0, maxLength)}...`;
}

export function toGoogleMapsEmbedUrl(url?: string) {
    const trimmed = url?.trim();
    if (!trimmed) return "";
    if (trimmed.includes("/maps/embed")) return trimmed;

    const placeMatch = trimmed.match(/\/maps\/place\/([^/@?]+)/);
    const coordMatch = trimmed.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    const query = placeMatch?.[1] || (coordMatch ? `${coordMatch[1]},${coordMatch[2]}` : "");

    if (!query) return trimmed;
    return `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${query}!6i17`;
}

export function extractFilteredWishes(raw: unknown, wishesSince?: string): WishType[] {
    const list: WishType[] = Array.isArray(raw)
        ? raw
        : Array.isArray((raw as { data?: WishType[] })?.data)
            ? (raw as { data: WishType[] }).data
            : [];
    if (!wishesSince) return list;
    const sinceMs = new Date(wishesSince).getTime();
    if (isNaN(sinceMs)) return list;
    return list.filter((w) => !w.createdAt || new Date(w.createdAt).getTime() >= sinceMs);
}
