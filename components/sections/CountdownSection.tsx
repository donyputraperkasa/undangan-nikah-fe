import Countdown from "../shared/Countdown";
import { Calendar } from "lucide-react";
import { defaultInvitation } from "@/data/invitations";
import type { SectionContentProps } from "@/types/invitation.type";

export default function CountdownSection({ content = defaultInvitation }: SectionContentProps) {
    return (
        <section className="w-full bg-[#FAF7F2] px-6 py-20 md:py-28 text-center border-t border-[#EFE8DD]">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
                <p className="text-xs sm:text-sm tracking-[0.35em] uppercase text-[#A67C52] font-semibold mb-3">
                    Yang akan dilaksanakan pada:
                </p>

                <h2 className="text-5xl sm:text-6xl md:text-7xl font-serif text-[#2E335B] font-semibold tracking-tight mb-2">
                    {content.shortDate}
                </h2>

                <p className="text-sm sm:text-base font-serif italic text-[#726558] mb-10">
                    {content.fullDateLabel}
                </p>

                <div className="w-full mb-10">
                    <Countdown targetDateIso={content.targetDateIso} />
                </div>

                <a
                    href={content.calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#5B4B8A] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4B3D74] hover:shadow-lg active:translate-y-0"
                >
                    <Calendar size={17} /> Simpan ke Google Calendar
                </a>
            </div>
        </section>
    );
}
