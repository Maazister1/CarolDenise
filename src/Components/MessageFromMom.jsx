import React from 'react';

// "A Message From Mom" section + white "LOVE WINS" quote band, shared by the Resources and About pages.
function MessageFromMom({ label = 'A MESSAGE FROM MOM', id = 'message' }) {
    return (
        <>
        <section id={id} className="relative w-full py-16 md:py-24 px-6 md:px-12 bg-[#14213D] text-white overflow-hidden scroll-mt-20">
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full border border-white/10"></div>
            <svg className="pointer-events-none absolute top-10 -left-10 w-64 h-64 text-white/[0.04]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>

            <div className="relative max-w-4xl mx-auto text-center">
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-6 block">
                    {label}
                </span>
                <h2 className="text-3xl sm:text-5xl font-serif italic leading-tight mb-8">
                    Remember that YOU matter! <br className="hidden sm:block" />And in the end, love wins!
                </h2>
                <div className="flex flex-col gap-5 text-sm sm:text-lg text-white/80 leading-relaxed font-serif text-left sm:text-center">
                    <p>
                        In conclusion, integrating these tools into your toolbox and into your daily life—being inquisitive, empathetic, prepared, and informed—can help you build a strong sense of social awareness, resilience, and support, both for yourself and the broader community.
                    </p>
                    <p>
                        There will be times when you DO NOT KNOW what you need to know in order to move forward. That’s okay. You CAN learn what you need to learn. You can acquire the tools and resources that you need to build a good life. We’ve got this! YOU’VE GOT THIS! YOU can do this!
                    </p>
                    <p>
                        When nothing seems to make sense… and you don’t know what you don’t know… go back to what you DO know: You are wanted! You are needed! And YOU, young person, are of great value! You are of unique and unrepeatable value. YOU are greatly loved by me and by many of those around you!
                    </p>
                    <p>
                        The best is yet to come. Why? Because the best is ALWAYS yet to come! And in the end, LOVE WINS!
                    </p>
                </div>
            </div>
        </section>

        {/* ---------- Quote band ---------- */}
        <section className="w-full bg-white text-[#14213D] py-16 md:py-20 px-6 md:px-12 border-b border-[#14213D]/10">
            <div className="max-w-3xl mx-auto text-center">
                <span className="block text-6xl font-serif text-[#14213D]/25 leading-none -mb-4">&ldquo;</span>
                <blockquote className="text-xl sm:text-3xl font-serif italic leading-snug">
                    LOVE WINS! That is the truth. If you cannot bring yourself to believe that yet, you can borrow my faith in love. Love is the MOST valuable tool in your toolbox. Keep that one close.
                </blockquote>
            </div>
        </section>
        </>
    );
}

export default MessageFromMom;
