import Image from "next/image";
import { MapPin } from "lucide-react";
import GununganOrnament from "../ornaments/GununganOrnament";
import VintageCorner from "../ornaments/VintageCorner";
import { defaultInvitation } from "@/data/invitations";
import { toGoogleMapsEmbedUrl } from "@/lib/utils";
import type { SectionContentProps } from "@/types/invitation.type";

export default function MapSection({ content = defaultInvitation }: SectionContentProps) {
    const { mapSection, eventSection } = content;
    const embedUrl = toGoogleMapsEmbedUrl(mapSection.embedMapUrl);

    return (
        <section id="map-section" className="w-full bg-[#FAF7F2] px-6 py-20 md:py-28 border-t border-[#EFE8DD]">
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                <div className="w-12 h-16 mb-4 opacity-80">
                    <GununganOrnament variant="full" color="#A67C52" className="w-full h-full" />
                </div>

                <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-[#A67C52] font-semibold mb-3">
                    {mapSection.subtitle}
                </p>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2E335B] mb-6">
                    {mapSection.title}
                </h2>

                <p className="max-w-xl text-[#6B5E78] leading-relaxed mb-12 text-sm sm:text-base font-serif italic">
                    &ldquo;{mapSection.description}&rdquo;
                </p>

                <div className="grid md:grid-cols-2 gap-8 w-full max-w-3xl items-center mb-12">
                    <div className="relative overflow-hidden rounded-[2rem] border border-[#E6DCCE] bg-white/90 p-8 shadow-xl shadow-[#A67C52]/10 flex flex-col items-center">
                        <VintageCorner position="top-right" color="#A67C52" className="m-2" />
                        <VintageCorner position="bottom-left" color="#A67C52" className="m-2" />

                        <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#2E335B] mb-5">
                            SCAN LOKASI
                        </p>

                        <div className="w-48 sm:w-56 p-4 rounded-2xl bg-[#614B35] text-white flex flex-col items-center shadow-lg">
                            <div className="bg-[#FAF7F2] text-[#614B35] text-[11px] font-bold tracking-[0.2em] px-4 py-1 rounded-md uppercase mb-3">
                                SCAN ME
                            </div>
                            <div className="bg-white p-3 rounded-xl shadow-inner w-full flex items-center justify-center overflow-hidden">
                                <Image
                                    src={mapSection.qrImage || "/images/scan-alamat.png"}
                                    alt="Scan Barcode Alamat"
                                    width={200}
                                    height={200}
                                    className="w-full h-auto max-w-[170px] aspect-square object-contain"
                                />
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-[#726558] max-w-xs">
                            Arahkan kamera smartphone Anda ke QR code atau klik tombol di bawah untuk membuka peta.
                        </p>
                    </div>

                    <div className="space-y-4 text-left">
                        {[...eventSection.events].reverse().map((ev, idx) => (
                            <div key={ev.badge + idx} className="rounded-2xl border border-[#E6DCCE] bg-white/90 p-6 shadow-md">
                                <div className="flex items-start gap-3">
                                    <MapPin className="text-[#A67C52] shrink-0 mt-1" size={20} />
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#A67C52]">
                                            Lokasi {ev.badge}
                                        </span>
                                        <h4 className="font-serif text-lg font-semibold text-[#2E335B]">{ev.venueName}</h4>
                                        <p className="text-xs text-[#726558] mt-1">{ev.venueCity}</p>
                                        <a
                                            href={ev.mapsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`mt-3 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                                                idx === 0
                                                    ? "bg-[#5B4B8A] text-white shadow-sm hover:bg-[#4B3D74]"
                                                    : "bg-[#FAF4EC] border border-[#E6DCCE] text-[#2E335B] hover:bg-[#5B4B8A] hover:text-white"
                                            }`}
                                        >
                                            Buka di Google Maps
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {embedUrl && (
                    <div className="w-full overflow-hidden rounded-[2rem] shadow-xl shadow-[#A67C52]/10 border border-[#E6DCCE]">
                        <iframe
                            src={embedUrl}
                            width="100%"
                            height="400"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="border-0 w-full"
                            title="Peta Lokasi Acara"
                        />
                    </div>
                )}
            </div>
        </section>
    );
}
