export type PersonProfile = {
    roleLabel: string;
    nickName: string;
    fullName: string;
    parentsText: string;
    address: string;
};

export type EventItem = {
    badge: string;
    dateLabel: string;
    timeLines: string[];
    venueName: string;
    venueCity: string;
    mapsUrl: string;
};

export type InvitationContent = {
    slug: string;
    coverTitle: string;
    primaryName: string;
    secondaryName: string;
    inviteGreeting: string;
    openButtonLabel: string;
    shortDate: string;
    fullDateLabel: string;
    targetDateIso: string;
    calendarUrl: string;
    quote: {
        mainQuote: string;
        subQuote: string;
        verseText: string;
        verseSource: string;
    };
    couple: {
        subtitle: string;
        title: string;
        firstPerson: PersonProfile;
        secondPerson: PersonProfile;
    };
    eventSection: {
        subtitle: string;
        title: string;
        description: string;
        events: EventItem[];
    };
    mapSection: {
        subtitle: string;
        title: string;
        description: string;
        qrImage?: string;
        embedMapUrl: string;
    };
    closing: {
        subtitle: string;
        title: string;
        message: string;
        signatureLabel: string;
        coupleSignature: string;
    };
    wishesSince?: string;
    wishesUntil?: string;
};

export interface InvitationPageProps {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ to?: string | string[] }>;
}

export type HeroSectionProps = {
    guestName?: string;
    content?: InvitationContent;
};

export type SectionContentProps = {
    content?: InvitationContent;
};

export type CountdownProps = {
    targetDateIso?: string;
};

export type TimeLeft = {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
};

export type GoogleMapsButtonProps = {
    link: string;
};

export type CopiedType = "link" | "message" | null;

export type InvitationSharePreviewProps = {
    invitationUrl: string;
    message: string;
    whatsappUrl: string;
    copied: CopiedType;
    onCopy: (value: string, type: "link" | "message") => void;
};
