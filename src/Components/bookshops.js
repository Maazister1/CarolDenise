// Partner lists, shown on the Home page and the Partners page.
// To add one, copy an entry and fill in the fields.
// `address` is optional; if it's missing the website domain is shown instead.

// Independent Bookshops
const bookshops = [
    {
        name: 'Epilogue Books',
        address: 'N88W16739 Main St, Menomonee Falls, WI 53051',
        url: 'https://www.epilogue-books.com/'
    },
    {
        name: "Lion's Mouth Bookstore",
        address: 'Green Bay, WI',
        url: 'https://lionsmouthbookstore.com/'
    },
    {
        name: 'The Book Nook',
        address: '62 North Main Street, Hartford, WI',
        url: 'https://www.thebooknookwi.com/'
    }
];

// Community Organizations
export const communityOrganizations = [
    {
        name: 'National Alliance on Mental Illness Southeastern WI',
        address: 'Southeastern Wisconsin',
        url: 'https://namisoutheastwi.org/'
    },
    {
        name: 'National Alliance on Mental Illness Washington County, WI',
        address: 'Washington County, WI',
        url: 'https://www.namiwashco.org/'
    },
    {
        name: 'YMCA Sturgeon Bay, WI',
        address: 'Sturgeon Bay, WI',
        url: 'https://www.doorcountyymca.org/'
    }
];

// Collaborative Initiatives
export const collaborativeInitiatives = [
    {
        name: 'Ventures In People, Inc',
        url: 'https://www.viphaiti.org/'
    },
    {
        name: 'Franciscan Peacemakers',
        url: 'https://franciscanpeacemakers.org/'
    },
    {
        name: 'Repairers of the Breach',
        url: 'https://www.repairers.org/'
    }
];

// Text under a partner's name: its address, or its website domain.
export const partnerSubtitle = (p) =>
    p.address || p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default bookshops;
