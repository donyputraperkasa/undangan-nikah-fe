"use client";

import { useEffect, useState } from "react";
import Card from "../ui/Card";
import type { CountdownProps, TimeLeft } from "@/types/invitation.type";

const EMPTY_TIME: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function calculateTimeLeft(targetIso: string): TimeLeft {
    const difference = new Date(targetIso).getTime() - Date.now();
    if (difference <= 0 || isNaN(difference)) return EMPTY_TIME;

    return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
    };
}

export default function Countdown({ targetDateIso = "2026-11-27T10:00:00+07:00" }: CountdownProps) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

    useEffect(() => {
        setTimeLeft(calculateTimeLeft(targetDateIso));
        const timer = window.setInterval(() => {
            setTimeLeft(calculateTimeLeft(targetDateIso));
        }, 1000);

        return () => window.clearInterval(timer);
    }, [targetDateIso]);

    const items = [
        { label: "Hari", value: timeLeft?.days ?? 0 },
        { label: "Jam", value: timeLeft?.hours ?? 0 },
        { label: "Menit", value: timeLeft?.minutes ?? 0 },
        { label: "Detik", value: timeLeft?.seconds ?? 0 },
    ];

    return (
        <section className="flex w-full flex-col items-center justify-center">
            <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 md:gap-5">
                {items.map((item) => (
                    <Card
                        key={item.label}
                        className="rounded-2xl border border-[#E6DCCE] bg-white/90 py-6 sm:py-8 text-center shadow-lg shadow-[#A67C52]/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <h3 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2E335B]">
                            {String(item.value).padStart(2, "0")}
                        </h3>
                        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A67C52]">
                            {item.label}
                        </p>
                    </Card>
                ))}
            </div>
        </section>
    );
}
