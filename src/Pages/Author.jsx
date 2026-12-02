import React from 'react';
import author1 from '../assets/author.jpg';
import MessageFromMom from '../Components/MessageFromMom';


// Social links (same as the original thefamilymatriarch.com About page)
const socialLinks = [
    {
        name: 'Instagram',
        url: 'https://www.instagram.com/carol_deniseauthor/',
        icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'
    },
    {
        name: 'Facebook',
        url: 'https://www.facebook.com/people/Carol-Denise/61564806887388/',
        icon: 'M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z'
    },
    {
        name: 'X (Twitter)',
        url: 'https://x.com/authcaroldenise',
        icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'
    }
];

function Author() {
    return (
        <div className="w-full min-h-screen bg-white font-sans">
            {/* Hero / Header Section */}
            <section className="w-full bg-[#F7F7F7] py-16 md:py-24 px-6 md:px-12 text-center border-b border-[#14213D]/10">
                <div className="max-w-4xl mx-auto">
                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#14213D]/70 mb-3 block">
                        THE CREATIVE MIND · 2026
                    </span>
                    <h1 className="text-4xl sm:text-6xl font-serif font-normal text-[#14213D] tracking-tight mb-4">
                        Meet Carol Denise
                    </h1>
                    <p className="text-base sm:text-lg text-[#14213D]/80 leading-relaxed max-w-2xl mx-auto font-serif italic">
                        Author, mentor, and lifelong advocate for building stronger communities through meaningful relationships.
                    </p>
                </div>
            </section>

            {/* Main Bio Section */}
            <section className="w-full py-16 md:py-24 px-6 md:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        
                        {/* Left Side: Author Image */}
                        <div className="lg:col-span-6">
                            <div className="w-full h-380px sm:h-500px overflow-hidden bg-[#14213D]/5 border border-[#14213D]/10">
                                <img 
                                    src={author1} 
                                    alt="Carol Denise writing" 
                                    className="w-full h-full object-cover object-center"
                                />
                            </div>
                        </div>

                        {/* Right Side: Detailed Content & Bio */}
                        <div className="lg:col-span-6 flex flex-col items-start text-left">
                            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#14213D]/70 mb-3">
                                BACKGROUND & JOURNEY
                            </span>

                            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#14213D] tracking-tight mb-6">
                                A Legacy Built on Love and Purpose
                            </h2>

                            <p className="text-sm sm:text-base text-[#14213D]/80 leading-relaxed mb-4">
                                Carol Denise is an author, mentor, and lifelong advocate for building stronger communities through meaningful relationships. Her career spans nearly three decades in financial services, alongside years of leading youth mentoring initiatives, school partnership programs, and community outreach.
                            </p>

                            <p className="text-sm sm:text-base text-[#14213D]/80 leading-relaxed mb-6">
                                These experiences shaped her passion for helping people discover hope, purpose, and connection in every stage of life. Today, her writing explores the challenges of loneliness, resilience, and personal growth, encouraging readers to strengthen relationships, embrace their unique gifts, and become a positive influence in the lives of others.
                            </p>

                            <p className="text-sm sm:text-base text-[#14213D]/80 leading-relaxed">
                                Every book reflects her deep commitment to inspiring hope that reaches far beyond the page, connecting directly with the hearts of families and individuals navigating their own journeys.
                            </p>

                            {/* Social links */}
                            <div className="mt-8 pt-6 border-t border-[#14213D]/10 w-full">
                                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#14213D]/70 mb-4 block">
                                    FOLLOW CAROL
                                </span>
                                <div className="flex flex-wrap gap-3">
                                    {socialLinks.map((link) => (
                                        <a
                                            key={link.name}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Carol Denise on ${link.name}`}
                                            className="flex items-center gap-2 border border-[#14213D]/25 text-[#14213D] hover:bg-[#14213D] hover:text-white text-xs font-bold uppercase tracking-widest px-4 py-2.5 no-underline transition-colors"
                                        >
                                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                                <path d={link.icon} />
                                            </svg>
                                            {link.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Mission / Values Section */}
            <section className="w-full bg-[#F7F7F7] py-16 md:py-24 px-6 md:px-12 border-t border-[#14213D]/10">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#14213D]/70 mb-3 block">
                        CORE PHILOSOPHY
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#14213D] tracking-tight">
                        What Drives Her Writing
                    </h2>
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 border border-[#14213D]/10 text-left">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14213D]/70 block mb-2">01</span>
                        <h3 className="text-xl font-serif text-[#14213D] mb-3">Connection</h3>
                        <p className="text-sm text-[#14213D]/80 leading-relaxed">
                            Fostering deep, authentic bonds within families and communities to combat isolation and build mutual support structures.
                        </p>
                    </div>

                    <div className="bg-white p-8 border border-[#14213D]/10 text-left">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14213D]/70 block mb-2">02</span>
                        <h3 className="text-xl font-serif text-[#14213D] mb-3">Resilience</h3>
                        <p className="text-sm text-[#14213D]/80 leading-relaxed">
                            Empowering individuals to navigate life's unexpected hurdles with grace, humor, and a renewed sense of personal inner strength.
                        </p>
                    </div>

                    <div className="bg-white p-8 border border-[#14213D]/10 text-left">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14213D]/70 block mb-2">03</span>
                        <h3 className="text-xl font-serif text-[#14213D] mb-3">Legacy</h3>
                        <p className="text-sm text-[#14213D]/80 leading-relaxed">
                            Writing love letters and guiding frameworks for future generations, inspiring young minds to become matriarchs and leaders of tomorrow.
                        </p>
                    </div>
                </div>
            </section>

            {/* A Message From Mom */}
            <MessageFromMom />
        </div>
    );
}

export default Author;