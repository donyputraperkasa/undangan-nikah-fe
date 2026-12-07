import MusicButton from "@/components/shared/MusicButton";
import HeroSection from "@/components/sections/HeroSection";
import QuoteSection from "@/components/sections/QuoteSection";
import CoupleSection from "@/components/sections/CoupleSection";
import CountdownSection from "@/components/sections/CountdownSection";
import EventSection from "@/components/sections/EventSection";
import MapSection from "@/components/sections/MapSection";
import RSVPSection from "@/components/sections/RSVPSection";
import WishSection from "@/components/sections/WishesSection";
import ClosingSection from "@/components/sections/ClosingSection";
import CreateByMe from "@/components/sections/CreateByMe";
import { getInvitationBySlug } from "@/data/invitations";
import type { InvitationPageProps } from "@/types/invitation.type";

export default async function InvitationPage({
    params,
    searchParams,
}: InvitationPageProps) {
    const { slug } = await params;
    const query = await searchParams;

    const requestedGuest = Array.isArray(query.to) ? query.to[0] : query.to;
    const guestName = requestedGuest?.trim().slice(0, 80) || "Tamu Undangan";
    const content = getInvitationBySlug(slug);

    return (
        <main data-invitation-slug={slug} className="flex flex-col items-center justify-center overflow-x-hidden bg-[#FAF7F2] text-[#2D2638] w-full">
            <MusicButton />
            <HeroSection guestName={guestName} content={content} />
            <QuoteSection content={content} />
            <CoupleSection content={content} />
            <CountdownSection content={content} />
            <EventSection content={content} />
            <MapSection content={content} />
            <RSVPSection guestName={guestName} />
            <WishSection guestName={guestName} coupleSignature={content.closing.coupleSignature} wishesSince={content.wishesSince} wishesUntil={content.wishesUntil} />
            <ClosingSection content={content} />
            <CreateByMe />
        </main>
    );
}
