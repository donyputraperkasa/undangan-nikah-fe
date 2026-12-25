import type { InvitationContent } from "@/types/invitation.type";

// const nugrohoAgataContent: InvitationContent = {
//     slug: "nugroho-agata",
//     coverTitle: "Undangan Pernikahan",
//     primaryName: "Nugroho",
//     secondaryName: "Agata",
//     inviteGreeting: "Turut Mengundang Bapak/Ibu/Saudara/i",
//     openButtonLabel: "Buka Undangan",
//     shortDate: "27.11.2026",
//     fullDateLabel: "Jumat, 27 November 2026",
//     targetDateIso: "2026-11-27T10:00:00+07:00",
//     calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+Nugroho+%26+Agata&dates=20261127T030000Z/20261127T140000Z&details=Pernikahan+Nugroho+%26+Agata.%0APemberkatan%3A+10.00+WIB+di+Gereja+St.+Paulus+Nganjuk%0AResepsi%3A+Sesi+1+(17.00+-+19.00+WIB)+%26+Sesi+2+(19.00+-+21.00+WIB)+di+Balai+Desa+Kelurahan+Semampir&location=Balai+Desa+Kelurahan+Semampir",
//     quote: {
//         mainQuote: "Cinta sejati adalah perjalanan panjang, di mana dua hati saling melengkapi dan bersama menggapai kebahagiaan.",
//         subQuote: "Dengan kerendahan hati, kami mengundang kehadiran Anda untuk merayakan awal dari perjalanan cinta kami.",
//         verseText: "Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.",
//         verseSource: "Matius 19 : 6",
//     },
//     couple: {
//         subtitle: "Mempelai",
//         title: "Kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan kami :",
//         firstPerson: {
//             roleLabel: "Mempelai Wanita",
//             nickName: "Agata",
//             fullName: "Agata Niken Mardiana, S.Pd.",
//             parentsText: "Putri Pertama dari Bapak Yohanes Sunardi & Ibu Yustina Sri Prihatini",
//             address: "Kediri",
//         },
//         secondPerson: {
//             roleLabel: "Mempelai Pria",
//             nickName: "Nugroho",
//             fullName: "Ignasius Dwi Cahyo Nugroho, A. Md.",
//             parentsText: "Putra Kedua dari Bapak Pius Sutrisno (Alm) & Ibu Heronima Sri Lestari Rahayu",
//             address: "Glondong Tirtonirmolo Kasihan Bantul",
//         },
//     },
//     eventSection: {
//         subtitle: "Rangkaian Acara",
//         title: "Hari Bahagia Kami",
//         description: "Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada:",
//         events: [
//             {
//                 badge: "Pemberkatan",
//                 dateLabel: "Jumat, 27 November 2026",
//                 timeLines: ["Pukul 10.00 WIB"],
//                 venueName: "Gereja St. Paulus Nganjuk",
//                 venueCity: "Kabupaten Nganjuk, Jawa Timur",
//                 mapsUrl: "https://maps.google.com/?q=Gereja+Katolik+St.+Paulus+Nganjuk",
//             },
//             {
//                 badge: "Resepsi",
//                 dateLabel: "Jumat, 27 November 2026",
//                 timeLines: ["Sesi 1 : 17.00 – 19.00 WIB", "Sesi 2 : 19.00 – 21.00 WIB"],
//                 venueName: "Balai Desa Kelurahan Semampir",
//                 venueCity: "Kota Kediri, Jawa Timur",
//                 mapsUrl: "https://maps.app.goo.gl/DT4vURy9rh9EGDi7A",
//             },
//         ],
//     },
//     mapSection: {
//         subtitle: "Lokasi Acara",
//         title: "Petunjuk Lokasi",
//         description: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.",
//         qrImage: "/images/scan-alamat.png",
//         embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.993437568165!2d112.00603107476839!3d-7.800900492219199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78572f0857e017%3A0x4e73198610713337!2sKantor%20Kelurahan%20Semampir!5e0!3m2!1sid!2sid!4v1716000000000!5m2!1sid!2sid",
//     },
//     closing: {
//         subtitle: "Terima Kasih",
//         title: "Sampai Jumpa di Hari Bahagia Kami",
//         message: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.",
//         signatureLabel: "Kami yang berbahagia",
//         coupleSignature: "Nugroho & Agata",
//     },
//     wishesUntil: "2026-12-06T23:59:59+07:00",
// };

// TEMPLATE ACARA BARU: Cukup ubah nilai "slug" dan isian di bawah ini (atau copy blok ini ke dalam invitationList)
export const nugrohoAgataContent: InvitationContent = {
    slug: "undangan-ngunduh-mantu", // <-- Nama ini otomatis menjadi link: localhost:3000/slug-acara-baru
    coverTitle: "Syukuran Ngunduh Mantu", // <-- Ganti judul sampul di sini
    primaryName: "Nugroho", // <-- Ganti nama 1 di sini
    secondaryName: "Agata", // <-- Ganti nama 2 di sini
    inviteGreeting: "Turut Mengundang Bapak/Ibu/Saudara/i",
    openButtonLabel: "Buka Undangan",
    shortDate: "02.01.2027",
    fullDateLabel: "Sabtu, 2 Januari 2027",
    targetDateIso: "2027-01-02T10:00:00+07:00",
    calendarUrl: "https://calendar.google.com/",

    quote: {
        mainQuote: "Cinta sejati adalah perjalanan panjang, di mana dua hati saling melengkapi dan bersama menggapai kebahagiaan.",
        subQuote: "Dengan kerendahan hati, kami mengundang kehadiran Anda untuk merayakan awal dari perjalanan cinta kami.",
        verseText: "Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.",
        verseSource: "Matius 19 : 6",
    },

    couple: {
        subtitle: "Mempelai",
        title: "Kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara kami :",
        firstPerson: { 
            roleLabel: "Mempelai Pria", 
            nickName: "Nugroho",     
            fullName: "Ignatius Dwi Cahyo Nugroho, A.Md.", 
            parentsText: "Putra dari Bapak Pius Sutrisno (Alm) & Ibu Heronima Sri Lestari Rahayu", 
            address: "Bantul" 
        },
        secondPerson: { 
            roleLabel: "Mempelai Wanita", 
            nickName: "Agata", 
            fullName: "Agata Niken Mardiana, S.Pd.", 
            parentsText: "Putri dari Bapak Yohanes Sunardi & Ibu Yustina Sri Prihatini", 
            address: "Kediri" 
        },
    },
    eventSection: {
        subtitle: "Rangkaian Acara",
        title: "Hari Bahagia Kami",
        description: "Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada:",
        events: [
            { 
                badge: "Acara Utama", 
                dateLabel: "Sabtu, 02 Januari 2027", 
                timeLines: ["Pukul 10.00 -11.00 WIB"], 
                venueName: "Gedung Madu Candhya", 
                venueCity: "Jl. Madukismo, Padokan Lor, Tirtonirmolo, Kec. Kasihan, Kabupaten Bantul, Daerah Istimewa Yogyakarta 55184", 
                mapsUrl: "https://www.google.com/maps/place/Gedung+Madu+Candhya/@-7.8288066,110.3441778,17z/data=!3m1!4b1!4m6!3m5!1s0x2e7a57cfeb7f3971:0xc6ca39bfbca7d3f1!8m2!3d-7.8288066!4d110.3441778!16s%2Fg%2F11bw21dkxp?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D" 
            },
        ],
    },

    mapSection: { 
        subtitle: "Lokasi Acara", 
        title: "Petunjuk Lokasi", 
        description: "Merupakan suatu kehormatan bagi kami apabila Anda berkenan hadir.", 
        qrImage: "/images/madukismo.png", 
        embedMapUrl: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sGedung+Madu+Candhya!6i17" 
    },

    closing: { 
        subtitle: "Terima Kasih", 
        title: "Sampai Jumpa di Hari Bahagia Kami", 
        message: "Terima kasih atas kehadiran dan doa restu Anda.", 
        signatureLabel: "Kami yang berbahagia", 
        coupleSignature: "Nugroho & Agata" 
    },
    wishesSince: "2027-01-02T00:00:00+07:00",
};


export const invitationList: InvitationContent[] = [nugrohoAgataContent];

export const invitationsBySlug: Record<string, InvitationContent> = Object.fromEntries(invitationList.map((item) => [item.slug.toLowerCase(), item]));
export const defaultInvitation = nugrohoAgataContent;

export function getInvitationBySlug(slug?: string): InvitationContent {
    if (!slug) return defaultInvitation;
    const normalized = slug.toLowerCase();
    return invitationsBySlug[normalized] || (normalized === "nugroho-agatha" ? nugrohoAgataContent : defaultInvitation);
}
