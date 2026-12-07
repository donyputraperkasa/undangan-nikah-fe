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

export function filterByDateRange<T extends { createdAt?: string }>(
    items: T[],
    since?: string,
    until?: string,
): T[] {
    const sinceMs = since ? new Date(since).getTime() : NaN;
    const untilMs = until ? new Date(until).getTime() : NaN;
    if (isNaN(sinceMs) && isNaN(untilMs)) return items;

    return items.filter((item) => {
        if (!item.createdAt) return true;
        const t = new Date(item.createdAt).getTime();
        if (isNaN(t)) return true;
        if (!isNaN(sinceMs) && t < sinceMs) return false;
        if (!isNaN(untilMs) && t > untilMs) return false;
        return true;
    });
}

export function extractFilteredWishes(raw: unknown, since?: string, until?: string): WishType[] {
    const list: WishType[] = Array.isArray(raw)
        ? raw
        : Array.isArray((raw as { data?: WishType[] })?.data)
            ? (raw as { data: WishType[] }).data
            : [];
    return filterByDateRange(list, since, until);
}
