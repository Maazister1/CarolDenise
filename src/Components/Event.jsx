import React, { useState, useEffect } from 'react'
import calenderbg from '../assets/CalenderBg.png'
import { IconMapPin, IconCalendar, IconClock, IconSparkles, IconExternalLink, IconChevronLeft, IconChevronRight } from '@tabler/icons-react'

// ---------------------------------------------------------------------------
// Calendar of events.
// To add an event: copy one object below and fill in the fields.
// `start` / `end` use YYYY-MM-DD. Events whose `end` date has passed are
// hidden automatically, so old events can simply stay in the list.
// ---------------------------------------------------------------------------
const events = [
    {
        id: 'untitledtown-2026',
        badge: 'UntitledTown Book & Author Festival',
        dateLabel: 'SEP 25 - 27, 2026',
        start: '2026-09-25',
        end: '2026-09-27',
        title: 'Lions Mouth Author Talk',
        location: 'Lions Mouth Bookstore, 211 N Washington St, Green Bay, 54301',
        description: 'Friday Sept 25 - Sun Sept 27, 2026. Join us at Lions Mouth Bookstore for an exclusive author talk, readings, and community book signing event as part of the UntitledTown festival.'
    },
    {
        id: 'cup-of-health-2027',
        badge: 'Cup of Health',
        dateLabel: 'TUE, APR 27, 2027 · 10:00 AM',
        start: '2027-04-27',
        end: '2027-04-27',
        title: 'Mental Health: What If We Talked About It?',
        location: 'Menomonee Falls Community Center',
        description: 'Go to FallsRec.org for more information or call the Menomonee Falls Community Education and Recreation Department, Monday - Friday, 8AM - 4:30PM, at 262-255-8460.',
        link: { label: 'FallsRec.org', url: 'https://www.fallsrec.org/' },
        phone: { label: '262-255-8460', tel: '+12622558460' }
    },
    {
        id: 'mental-health-awareness-week-2027',
        badge: 'Awareness Week',
        dateLabel: 'MAY 10 - 16, 2027',
        start: '2027-05-10',
        end: '2027-05-16',
        title: 'National Mental Health Awareness Week',
        description: 'A week dedicated to raising awareness, breaking the stigma, and starting honest conversations about mental health. Check in on the people you love, reach out if you are struggling, and remember: you matter.'
    },
    {
        id: 'world-mental-health-day-2027',
        badge: 'Hosted by WHO',
        dateLabel: 'SUN, OCT 10, 2027',
        start: '2027-10-10',
        end: '2027-10-10',
        title: 'World Mental Health Day',
        description: 'A global day for mental health education, awareness, and advocacy, recognized by the World Health Organization. Join people around the world in supporting mental well-being for everyone.',
        link: { label: 'WHO.int', url: 'https://www.who.int/campaigns/world-mental-health-day' }
    }
];

const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Parse YYYY-MM-DD as a local date (avoids timezone shifts)
const parseDate = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
};

function MiniCalendar({ start, end }) {
    const first = parseDate(start);
    const last = parseDate(end);
    const year = first.getFullYear();
    const month = first.getMonth();
    const lead = new Date(year, month, 1).getDay();
    const total = new Date(year, month + 1, 0).getDate();
    const days = [...Array(lead).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
    const lastDay = last.getMonth() === month ? last.getDate() : total;
    const sameDay = start === end;

    return (
        <div className="shrink-0 bg-white text-[#14213D] p-3.5 w-full sm:w-[230px] shadow-2xl rounded-xl border border-white/20">
            <div className="flex justify-between items-center mb-2.5 pb-2 border-b border-[#14213D]/10">
                <span className="text-xs font-bold tracking-wider uppercase text-[#14213D] flex items-center gap-1.5">
                    <IconCalendar className="w-4 h-4 text-[#14213D]/70" />
                    {monthNames[month]} {year}
                </span>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {weekDays.map((day) => (
                    <span key={day} className="text-[10px] font-bold text-[#14213D]/50">{day}</span>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
                {days.map((date, idx) => {
                    const inRange = date && date >= first.getDate() && date <= lastDay;
                    const isMainDate = date === first.getDate();
                    return (
                        <div
                            key={idx}
                            className={`h-6 text-[11px] flex items-center justify-center relative font-semibold rounded ${
                                isMainDate
                                    ? 'bg-[#14213D] text-white font-bold shadow-md scale-105'
                                    : inRange
                                    ? 'bg-[#14213D]/20 text-[#14213D] font-bold'
                                    : date
                                    ? 'text-[#14213D]/80'
                                    : 'text-transparent'
                            }`}
                        >
                            {date}
                            {isMainDate && (
                                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-900 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-500"></span>
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="mt-3 pt-2 border-t border-[#14213D]/10 flex items-center justify-between text-[11px] text-[#14213D]/70 font-medium">
                <span>{sameDay ? 'Event Date' : 'Event Dates'}</span>
                <span className="text-emerald-600 font-bold">
                    ✓ {monthNames[month].slice(0, 3)} {first.getDate()}{sameDay ? '' : `-${lastDay}`}
                </span>
            </div>
        </div>
    );
}

function EventCard({ ev }) {
    return (
        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">

            {/* Background image */}
            <img
                src={calenderbg}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>

            {/* Content */}
            <div className="relative z-10 min-h-[300px] sm:min-h-[320px] p-5 sm:py-8 sm:px-16 md:px-20 flex flex-col lg:flex-row items-center justify-between gap-6">

                <div className="text-left max-w-xl flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <span className="bg-amber-500/25 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                            <IconSparkles className="w-3.5 h-3.5" />
                            {ev.badge}
                        </span>
                        <span className="text-[11px] font-semibold tracking-wider text-gray-100 flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full backdrop-blur-md">
                            <IconClock className="w-3.5 h-3.5 text-amber-300" />
                            {ev.dateLabel}
                        </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-serif font-normal tracking-tight text-white m-0 leading-snug drop-shadow-md">
                        {ev.title}
                    </h3>

                    {ev.location && (
                        <p className="text-xs sm:text-sm font-medium text-amber-200 tracking-wide flex items-center gap-1.5 drop-shadow">
                            <IconMapPin className="w-4 h-4 text-amber-400 shrink-0" />
                            {ev.location}
                        </p>
                    )}

                    {ev.description && (
                        <p className="text-xs sm:text-sm text-gray-100 leading-relaxed font-normal bg-black/40 p-3 rounded-xl backdrop-blur-md border border-white/10 shadow-lg">
                            {ev.description}
                        </p>
                    )}

                    {(ev.link || ev.phone) && (
                        <div className="flex flex-wrap gap-3">
                            {ev.link && (
                                <a
                                    href={ev.link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 bg-white text-[#14213D] text-[11px] font-bold uppercase tracking-widest px-4 py-2 no-underline hover:bg-white/90 transition-colors"
                                >
                                    {ev.link.label}
                                    <IconExternalLink className="w-3.5 h-3.5" />
                                </a>
                            )}
                            {ev.phone && (
                                <a
                                    href={`tel:${ev.phone.tel}`}
                                    className="flex items-center gap-1.5 border border-white/50 text-white text-[11px] font-bold uppercase tracking-widest px-4 py-2 no-underline hover:bg-white/10 transition-colors"
                                >
                                    Call {ev.phone.label}
                                </a>
                            )}
                        </div>
                    )}
                </div>

                <MiniCalendar start={ev.start} end={ev.end} />
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// OLD layout (all events stacked one under another), kept for reference.
// Replaced by the slider below.
// ---------------------------------------------------------------------------
// function EventStackedOld() {
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     const upcoming = events
//         .filter((e) => parseDate(e.end) >= today)
//         .sort((a, b) => parseDate(a.start) - parseDate(b.start));
//
//     if (upcoming.length === 0) return null;
//
//     return (
//         <div className="w-full max-w-7xl mx-auto px-4 py-6 flex flex-col gap-6">
//             {upcoming.map((ev) => (
//                 <div key={ev.id} className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
//
//                     {/* Background image */}
//                     <img
//                         src={calenderbg}
//                         alt=""
//                         aria-hidden="true"
//                         className="absolute inset-0 w-full h-full object-cover"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
//
//                     {/* Content */}
//                     <div className="relative z-10 min-h-[380px] sm:min-h-[420px] p-6 sm:p-10 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
//
//                         <div className="text-left max-w-xl flex flex-col gap-3">
//                             <div className="flex flex-wrap items-center gap-2.5">
//                                 <span className="bg-amber-500/25 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
//                                     <IconSparkles className="w-3.5 h-3.5" />
//                                     {ev.badge}
//                                 </span>
//                                 <span className="text-[11px] font-semibold tracking-wider text-gray-100 flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full backdrop-blur-md">
//                                     <IconClock className="w-3.5 h-3.5 text-amber-300" />
//                                     {ev.dateLabel}
//                                 </span>
//                             </div>
//
//                             <h3 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-white m-0 leading-snug drop-shadow-md">
//                                 {ev.title}
//                             </h3>
//
//                             {ev.location && (
//                                 <p className="text-xs sm:text-sm font-medium text-amber-200 tracking-wide flex items-center gap-1.5 drop-shadow">
//                                     <IconMapPin className="w-4 h-4 text-amber-400 shrink-0" />
//                                     {ev.location}
//                                 </p>
//                             )}
//
//                             {ev.description && (
//                                 <p className="text-xs sm:text-sm text-gray-100 leading-relaxed font-normal bg-black/40 p-3.5 rounded-xl backdrop-blur-md border border-white/10 shadow-lg">
//                                     {ev.description}
//                                 </p>
//                             )}
//
//                             {(ev.link || ev.phone) && (
//                                 <div className="flex flex-wrap gap-3">
//                                     {ev.link && (
//                                         <a
//                                             href={ev.link.url}
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                             className="flex items-center gap-1.5 bg-white text-[#14213D] text-[11px] font-bold uppercase tracking-widest px-4 py-2 no-underline hover:bg-white/90 transition-colors"
//                                         >
//                                             {ev.link.label}
//                                             <IconExternalLink className="w-3.5 h-3.5" />
//                                         </a>
//                                     )}
//                                     {ev.phone && (
//                                         <a
//                                             href={`tel:${ev.phone.tel}`}
//                                             className="flex items-center gap-1.5 border border-white/50 text-white text-[11px] font-bold uppercase tracking-widest px-4 py-2 no-underline hover:bg-white/10 transition-colors"
//                                         >
//                                             Call {ev.phone.label}
//                                         </a>
//                                     )}
//                                 </div>
//                             )}
//                         </div>
//
//                         <MiniCalendar start={ev.start} end={ev.end} />
//                     </div>
//                 </div>
//             ))}
//         </div>
//     )
// }

function Event() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const upcoming = events
        .filter((e) => parseDate(e.end) >= today)
        .sort((a, b) => parseDate(a.start) - parseDate(b.start));

    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const count = upcoming.length;

    // Auto-advance every 7s (pauses while hovered)
    useEffect(() => {
        if (count < 2 || paused) return;
        const t = setTimeout(() => setIndex((i) => (i + 1) % count), 7000);
        return () => clearTimeout(t);
    }, [index, paused, count]);

    if (count === 0) return null;

    const go = (i) => setIndex((i + count) % count);

    return (
        <div
            className="w-full max-w-6xl mx-auto px-4 py-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {/* Arrows sit inside the card; the card content has side padding (sm:px-16) so they never cover text */}
            <div className="relative">
                {/* Slides */}
                <div className="overflow-hidden rounded-2xl">
                    <div
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${index * 100}%)` }}
                    >
                        {upcoming.map((ev, i) => (
                            <div key={ev.id} className="w-full shrink-0" aria-hidden={i !== index}>
                                <EventCard ev={ev} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Arrows */}
                {count > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={() => go(index - 1)}
                            aria-label="Previous event"
                            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white text-[#14213D] shadow-md border border-[#14213D]/15 items-center justify-center hover:bg-[#14213D] hover:text-white transition-colors"
                        >
                            <IconChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => go(index + 1)}
                            aria-label="Next event"
                            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white text-[#14213D] shadow-md border border-[#14213D]/15 items-center justify-center hover:bg-[#14213D] hover:text-white transition-colors"
                        >
                            <IconChevronRight className="w-4 h-4" />
                        </button>
                    </>
                )}
            </div>

            {/* Dots + counter */}
            {count > 1 && (
                <div className="flex items-center justify-center gap-3 mt-5">
                    <button
                        type="button"
                        onClick={() => go(index - 1)}
                        aria-label="Previous event"
                        className="sm:hidden w-8 h-8 rounded-full bg-white text-[#14213D] shadow border border-[#14213D]/10 flex items-center justify-center"
                    >
                        <IconChevronLeft className="w-4 h-4" />
                    </button>
                    {upcoming.map((ev, i) => (
                        <button
                            key={ev.id}
                            type="button"
                            onClick={() => go(i)}
                            aria-label={`Show event ${i + 1}: ${ev.title}`}
                            className={`h-2.5 rounded-full transition-all duration-300 ${
                                i === index ? 'w-10 bg-[#14213D]' : 'w-2.5 bg-[#14213D]/25 hover:bg-[#14213D]/50'
                            }`}
                        />
                    ))}
                    <span className="ml-2 text-[11px] font-semibold tracking-widest text-[#14213D]/60">
                        {index + 1} / {count}
                    </span>
                    <button
                        type="button"
                        onClick={() => go(index + 1)}
                        aria-label="Next event"
                        className="sm:hidden w-8 h-8 rounded-full bg-white text-[#14213D] shadow border border-[#14213D]/10 flex items-center justify-center"
                    >
                        <IconChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    )
}

export default Event;
