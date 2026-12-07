import React from 'react';
// Old AI-generated images (replaced with real stock photos from Pexels, free license)
// import img1 from '../assets/1.jpg';
// import img2 from '../assets/2.jpg';
// import img3 from '../assets/3.jpg';
// Earlier stock photos (removed, replaced by the photos picked by the team):
// import img1 from '../assets/community-bookshop.jpg';      // pexels.com/photo/17910625
// import img2 from '../assets/community-organizations.jpg'; // pexels.com/photo/5710984
// import img3 from '../assets/community-initiatives.jpg';   // pexels.com/photo/6646949
import img1 from '../assets/partners-bookshops.jpg';     // pexels.com/photo/36442029
import img2 from '../assets/partners-organizations.jpg'; // pexels.com/photo/8815065
import img3 from '../assets/partners-initiatives.jpg';   // pexels.com/photo/8199707
import bookshops, { communityOrganizations, collaborativeInitiatives, partnerSubtitle } from './bookshops';

// Previous version of the list items (every box navy, white on hover):
//             {items.map((p) => (
//                 <a
//                     key={p.name}
//                     href={p.url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     // Navy box with white text; turns white with navy text on hover.
//                     // Fixed min height keeps every box the same size (long names wrap to 2 lines).
//                     // Old style: "border border-[#14213D]/15 border-l-4 border-l-[#14213D] ... hover:shadow-md" with navy text
//                     className="group flex items-center justify-between gap-3 min-h-[64px] md:min-h-[78px] bg-[#14213D] border border-[#14213D] border-l-4 px-4 py-2.5 no-underline hover:bg-white transition-colors duration-300"
//                 >
//                     <span className="flex flex-col">
//                         <span className="text-sm font-serif leading-snug text-white group-hover:text-[#14213D] transition-colors">{p.name}</span>
//                         <span className="text-[11px] text-white/70 group-hover:text-[#14213D]/60 transition-colors">{partnerSubtitle(p)}</span>
//                     </span>
//                     <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-white group-hover:text-[#14213D] group-hover:translate-x-1 transition-all">
//                         Visit &rarr;
//                     </span>
//                 </a>
//             ))}

// Compact linked partner list for the home page cards
function PartnerLinks({ items }) {
    return (
        <div className="flex flex-col gap-2 mb-5">
            {items.map((p, i) => {
                // First box in each column is navy with white text.
                // The rest are white with navy text and turn navy on hover.
                const first = i === 0;
                return (
                    <a
                        key={p.name}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        // Fixed min height keeps every box the same size (long names wrap to 2 lines).
                        className={`group flex items-center justify-between gap-3 min-h-[64px] md:min-h-[78px] border border-l-4 px-4 py-2.5 no-underline transition-colors duration-300 ${
                            first ? 'bg-[#14213D] border-[#14213D] hover:shadow-lg' : 'bg-white border-[#14213D]/15 border-l-[#14213D] hover:bg-[#14213D] hover:border-[#14213D]'
                        }`}
                    >
                        <span className="flex flex-col">
                            <span className={`text-sm font-serif leading-snug transition-colors ${first ? 'text-white' : 'text-[#14213D] group-hover:text-white'}`}>{p.name}</span>
                            <span className={`text-[11px] transition-colors ${first ? 'text-white/70' : 'text-[#14213D]/60 group-hover:text-white/70'}`}>{partnerSubtitle(p)}</span>
                        </span>
                        <span className={`shrink-0 text-[10px] font-bold uppercase tracking-widest group-hover:translate-x-1 transition-all ${first ? 'text-white' : 'text-[#14213D] group-hover:text-white'}`}>
                            Visit &rarr;
                        </span>
                    </a>
                );
            })}
        </div>
    );
}

function CommunityPartners() {
    return (
        <section className="w-full bg-white py-12 md:py-16 px-6 md:px-12 font-sans">
            <div className="max-w-7xl mx-auto">
                
                {/* Header Section with Title and All Partners link */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#14213D]/70 mb-2 block">
                            Community
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#14213D] tracking-tight">
                            Bookshops & Community Partners
                        </h2>
                    </div>
                    <a 
                        href="/pages/communitypages" 
                        className="text-xs font-bold uppercase tracking-wider text-[#14213D] hover:text-[#14213D]/70 no-underline transition-colors self-start md:self-auto mb-1"
                    >
                        VIEW ALL PARTNERS
                    </a>
                </div>

                {/* 3 Columns Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                    
                    {/* Card 1: Independent Bookshops */}
                    <div className="flex flex-col">
                        <div className="w-full h-[240px] sm:h-[280px] overflow-hidden bg-[#14213D]/5 mb-5">
                            <img 
                                src={img1} 
                                alt="Independent Bookshops" 
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                        <h3 className="text-xl font-serif text-[#14213D] font-normal mb-2">
                            Independent Bookshops
                        </h3>
                        <p className="text-sm text-[#14213D]/80 leading-relaxed mb-5 font-normal md:min-h-[4.5rem]">
                            Local and independent bookstore partners where you can find signed copies, special editions, and support community literacy.
                        </p>
                        {/* Old single-bookshop markup (replaced by PartnerLinks below):
                        {bookshops.map((shop) => (
                            <a
                                key={shop.name}
                                href={shop.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-between gap-3 border border-[#14213D]/15 border-l-4 border-l-[#14213D] px-4 py-3 mb-5 no-underline hover:shadow-md transition-shadow"
                            >
                                <span className="flex flex-col">
                                    <span className="text-sm font-serif text-[#14213D]">{shop.name}</span>
                                    <span className="text-[11px] text-[#14213D]/60">{shop.address}</span>
                                </span>
                                <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-[#14213D] group-hover:translate-x-1 transition-transform">
                                    Visit &rarr;
                                </span>
                            </a>
                        ))}
                        */}
                        <PartnerLinks items={bookshops} />
                        <a 
                            href="/pages/communitypages" 
                            className="text-xs font-bold uppercase tracking-wider text-[#14213D] hover:text-[#14213D]/70 no-underline transition-colors mt-auto"
                        >
                            LEARN MORE
                        </a>
                    </div>

                    {/* Card 2: Community Organizations */}
                    <div className="flex flex-col">
                        <div className="w-full h-[240px] sm:h-[280px] overflow-hidden bg-[#14213D]/5 mb-5">
                            <img 
                                src={img2} 
                                alt="Community Organizations" 
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                        <h3 className="text-xl font-serif text-[#14213D] font-normal mb-2">
                            Community Partners
                        </h3>
                        <p className="text-sm text-[#14213D]/80 leading-relaxed mb-5 font-normal md:min-h-[4.5rem]">
                            Collaborative networks, youth leadership groups, and organizations working together to uplift families and neighborhoods.
                        </p>
                        <PartnerLinks items={communityOrganizations} />
                        <a 
                            href="/pages/communitypages" 
                            className="text-xs font-bold uppercase tracking-wider text-[#14213D] hover:text-[#14213D]/70 no-underline transition-colors mt-auto"
                        >
                            LEARN MORE
                        </a>
                    </div>

                    {/* Card 3: Collaborative Initiatives */}
                    <div className="flex flex-col">
                        <div className="w-full h-[240px] sm:h-[280px] overflow-hidden bg-[#14213D]/5 mb-5">
                            <img 
                                src={img3} 
                                alt="Collaborative Initiatives" 
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                        <h3 className="text-xl font-serif text-[#14213D] font-normal mb-2">
                            Collaborative Initiatives
                        </h3>
                        <p className="text-sm text-[#14213D]/80 leading-relaxed mb-5 font-normal md:min-h-[4.5rem]">
                            Programs, outreach events, and shared spaces dedicated to advocacy, literacy growth, and empowering the next generation.
                        </p>
                        <PartnerLinks items={collaborativeInitiatives} />
                        <a 
                            href="/pages/initiatives" 
                            className="text-xs font-bold uppercase tracking-wider text-[#14213D] hover:text-[#14213D]/70 no-underline transition-colors mt-auto"
                        >
                            LEARN MORE
                        </a>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default CommunityPartners;