/**
 * All storefronts (countries) with their iTunes storefront IDs.
 * Format: [countryCode, storefrontId, label]
 */
const COUNTRY_DATA = [
    ['dz', 143563, 'Algeria'], ['ao', 143564, 'Angola'], ['ai', 143538, 'Anguilla'],
    ['ag', 143540, 'Antigua & Barbuda'], ['ar', 143505, 'Argentina'], ['am', 143524, 'Armenia'],
    ['au', 143460, 'Australia'], ['at', 143445, 'Austria'], ['az', 143568, 'Azerbaijan'],
    ['bh', 143559, 'Bahrain'], ['bd', 143490, 'Bangladesh'], ['bb', 143541, 'Barbados'],
    ['by', 143565, 'Belarus'], ['be', 143446, 'Belgium'], ['bz', 143555, 'Belize'],
    ['bm', 143542, 'Bermuda'], ['bo', 143556, 'Bolivia'], ['bw', 143525, 'Botswana'],
    ['br', 143503, 'Brazil'], ['vg', 143543, 'British Virgin Islands'], ['bn', 143560, 'Brunei'],
    ['bg', 143526, 'Bulgaria'], ['ca', 143455, 'Canada'], ['ky', 143544, 'Cayman Islands'],
    ['cl', 143483, 'Chile'], ['cn', 143465, 'China'], ['co', 143501, 'Colombia'],
    ['cr', 143495, 'Costa Rica'], ['ci', 143527, "Cote D'Ivoire"], ['hr', 143494, 'Croatia'],
    ['cy', 143557, 'Cyprus'], ['cz', 143489, 'Czech Republic'], ['dk', 143458, 'Denmark'],
    ['dm', 143545, 'Dominica'], ['do', 143508, 'Dominican Rep.'], ['ec', 143509, 'Ecuador'],
    ['eg', 143516, 'Egypt'], ['sv', 143506, 'El Salvador'], ['ee', 143518, 'Estonia'],
    ['fi', 143447, 'Finland'], ['fr', 143442, 'France'], ['de', 143443, 'Germany'],
    ['gh', 143573, 'Ghana'], ['gr', 143448, 'Greece'], ['gd', 143546, 'Grenada'],
    ['gt', 143504, 'Guatemala'], ['gy', 143553, 'Guyana'], ['hn', 143510, 'Honduras'],
    ['hk', 143463, 'Hong Kong'], ['hu', 143482, 'Hungary'], ['is', 143558, 'Iceland'],
    ['in', 143467, 'India'], ['id', 143476, 'Indonesia'], ['ie', 143449, 'Ireland'],
    ['il', 143491, 'Israel'], ['it', 143450, 'Italy'], ['jm', 143511, 'Jamaica'],
    ['jp', 143462, 'Japan'], ['jo', 143528, 'Jordan'], ['kz', 143517, 'Kazakhstan'],
    ['ke', 143529, 'Kenya'], ['kr', 143466, 'Korea'], ['kw', 143493, 'Kuwait'],
    ['lv', 143519, 'Latvia'], ['lb', 143497, 'Lebanon'], ['li', 143522, 'Liechtenstein'],
    ['lt', 143520, 'Lithuania'], ['lu', 143451, 'Luxembourg'], ['mo', 143515, 'Macau'],
    ['mk', 143530, 'Macedonia'], ['mg', 143531, 'Madagascar'], ['my', 143473, 'Malaysia'],
    ['mv', 143488, 'Maldives'], ['ml', 143532, 'Mali'], ['mt', 143521, 'Malta'],
    ['mu', 143533, 'Mauritius'], ['mx', 143468, 'Mexico'], ['md', 143523, 'Moldova'],
    ['ms', 143547, 'Montserrat'], ['np', 143484, 'Nepal'], ['nl', 143452, 'Netherlands'],
    ['nz', 143461, 'New Zealand'], ['ni', 143512, 'Nicaragua'], ['ne', 143534, 'Niger'],
    ['ng', 143561, 'Nigeria'], ['no', 143457, 'Norway'], ['om', 143562, 'Oman'],
    ['pk', 143477, 'Pakistan'], ['pa', 143485, 'Panama'], ['py', 143513, 'Paraguay'],
    ['pe', 143507, 'Peru'], ['ph', 143474, 'Philippines'], ['pl', 143478, 'Poland'],
    ['pt', 143453, 'Portugal'], ['qa', 143498, 'Qatar'], ['ro', 143487, 'Romania'],
    ['ru', 143469, 'Russia'], ['sa', 143479, 'Saudi Arabia'], ['sn', 143535, 'Senegal'],
    ['rs', 143500, 'Serbia'], ['sg', 143464, 'Singapore'], ['sk', 143496, 'Slovakia'],
    ['si', 143499, 'Slovenia'], ['za', 143472, 'South Africa'], ['es', 143454, 'Spain'],
    ['lk', 143486, 'Sri Lanka'], ['kn', 143548, 'St. Kitts & Nevis'], ['lc', 143549, 'St. Lucia'],
    ['vc', 143550, 'St. Vincent & Grenadines'], ['sr', 143554, 'Suriname'], ['se', 143456, 'Sweden'],
    ['ch', 143459, 'Switzerland'], ['tw', 143470, 'Taiwan'], ['tz', 143572, 'Tanzania'],
    ['th', 143475, 'Thailand'], ['bs', 143539, 'The Bahamas'], ['tt', 143551, 'Trinidad & Tobago'],
    ['tn', 143536, 'Tunisia'], ['tr', 143480, 'Turkey'], ['tc', 143552, 'Turks & Caicos'],
    ['ug', 143537, 'Uganda'], ['gb', 143444, 'UK'], ['ua', 143492, 'Ukraine'],
    ['ae', 143481, 'UAE'], ['uy', 143514, 'Uruguay'], ['us', 143441, 'USA'],
    ['uz', 143566, 'Uzbekistan'], ['ve', 143502, 'Venezuela'], ['vn', 143471, 'Vietnam'],
    ['ye', 143571, 'Yemen'],
];

/** Build storefronts array from compact data */
export const STOREFRONTS = COUNTRY_DATA.map(([cc, sf, label]) => ({
    id: String(sf), cc, label,
}));

export const DEFAULT_STOREFRONT = '143475'; // Thailand

const BASE_PARAMS = 'utscf=OjAAAAEAAAAAAAIAEAAAACMAJwArAA~~&utsk=6e3013c6d6fae3c2::::::235656c069bb0efb&v=92&caller=js&ctx_brand=tvs.sbd.9001';

const URL_TEMPLATES = {
    newReleases: `/api/itunes/uts/v3/shelves/edt.col.6154d7cf-1d1f-48d5-b243-cd12c9a6e877?locale=en-GB&pfm=windows&sf={{SF}}&${BASE_PARAMS}`,
    nowRentals: `/api/itunes/uts/v3/shelves/edt.col.6154d026-ee3c-4b2a-812a-29b088731324?locale=en-GB&pfm=windows&sf={{SF}}&${BASE_PARAMS}`,
    preOrders: `/api/itunes/uts/v3/shelves/edt.col.63f14d1f-80f4-4daf-bcc5-0bbc55f34c42?locale=en-US&pfm=windows&sf={{SF}}&${BASE_PARAMS}`,
};

/** Country-specific pre-order overrides (different collection IDs) */
const PRE_ORDER_OVERRIDES = {
    '143475': `/api/itunes/uts/v3/canvases/Rooms/edt.item.61721b7b-4313-4835-be90-3f4d7ff86e7b?locale=en-GB&pfm=windows&sf=143475&${BASE_PARAMS}&ctx_proot=tahoma_store&suppressAuthentication=true`, // Thailand
};

/**
 * Builds API URLs for a given storefront ID.
 * Uses iTunes RSS feeds for New Releases & Now Rentals, and UTS API for Pre-Orders.
 */
export function getApiUrls(storefrontId) {
    const sf = STOREFRONTS.find((s) => s.id === storefrontId) || STOREFRONTS[0];
    return {
        newReleases: `https://itunes.apple.com/${sf.cc}/rss/topmovies/limit=100/json`,
        nowRentals: `https://itunes.apple.com/${sf.cc}/rss/topvideorentals/limit=100/json`,
        preOrders: PRE_ORDER_OVERRIDES[sf.id] || URL_TEMPLATES.preOrders.replace('{{SF}}', sf.id),
    };
}

/**
 * Returns fixed URLs for New Releases and Now Rentals (always Thailand).
 */
export function getFixedUrls() {
    return {
        newReleases: URL_TEMPLATES.newReleases.replace('{{SF}}', DEFAULT_STOREFRONT),
        nowRentals: URL_TEMPLATES.nowRentals.replace('{{SF}}', DEFAULT_STOREFRONT),
    };
}

/**
 * Formats an iTunes image template URL to a concrete URL.
 */
export function formatImageUrl(url, width = 400, height = 600) {
    if (!url) return null;
    return url
        .replace('{w}', width)
        .replace('{h}', height)
        .replace('{f}', 'jpg')
        .replace('{c}', '');
}

/**
 * Formats seconds into a human-readable duration string.
 */
export function formatDuration(seconds) {
    if (!seconds) return '';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return h > 0 ? `${h}h ${m}m` : `${m} min`;
}

/**
 * Extracts and normalizes a poster image URL from an item's images object or RSS image array.
 */
function extractPosterUrl(images) {
    if (!images) return null;
    if (Array.isArray(images)) {
        // iTunes RSS feed image array
        const largest = images[images.length - 1]?.label;
        if (!largest) return null;
        return largest.replace(/\/\d+x\d+bb\.(png|jpg|webp)$/i, '/600x600bb.$1');
    }
    const raw =
        images.shelfItemImage?.url ||
        images.shelfImageBackground?.url ||
        images.artwork?.url ||
        null;
    return formatImageUrl(raw);
}

/**
 * Extracts link URL from UTS or RSS items.
 */
function extractLink(item) {
    if (typeof item.url === 'string') return item.url;
    if (Array.isArray(item.link)) {
        const alt = item.link.find((l) => l.attributes?.rel === 'alternate');
        if (alt?.attributes?.href) return alt.attributes.href;
        if (item.link[0]?.attributes?.href) return item.link[0].attributes.href;
    } else if (item.link?.attributes?.href) {
        return item.link.attributes.href;
    }
    if (typeof item.id?.label === 'string' && item.id.label.startsWith('http')) {
        return item.id.label;
    }
    return '#';
}

/**
 * Normalizes a raw API item (UTS or RSS) into a clean movie object.
 */
function normalizeItem(item) {
    // iTunes RSS entry format
    if (item['im:name'] || item['im:image']) {
        const id = item.id?.attributes?.['im:id'] || item.id?.label || String(Math.random());
        const title = item['im:name']?.label || item.title?.label || 'Unknown';
        const genre = item.category?.attributes?.label || item.category?.attributes?.term || '';
        const posterUrl = extractPosterUrl(item['im:image']);
        const link = extractLink(item);
        const releaseDate = item['im:releaseDate']?.attributes?.label || item['im:releaseDate']?.label || null;

        return {
            id,
            title,
            genre,
            duration: '',
            releaseDate,
            link,
            posterUrl,
            futureRentalAvailabilityDate: null,
        };
    }

    // Standard UTS item format
    return {
        id: item.id,
        title: item.title || 'Unknown',
        genre: item.genres?.[0]?.name || '',
        duration: formatDuration(item.duration),
        releaseDate: item.releaseDate || null,
        link: item.url || '#',
        posterUrl: extractPosterUrl(item.images),
        futureRentalAvailabilityDate: item.futureRentalAvailabilityDate || null,
    };
}

/**
 * Extracts items from the various API response formats (shelf / canvas / root / RSS feed).
 */
function extractItems(json) {
    // Standard "Shelf" format
    if (json.data?.shelf?.items) {
        return json.data.shelf.items;
    }

    // "Canvas" (Room) format — aggregate from all shelves
    if (json.data?.canvas?.shelves) {
        return json.data.canvas.shelves.flatMap((shelf) => shelf.items || []);
    }

    // Root level items
    if (json.items) {
        return json.items;
    }

    // iTunes RSS feed format
    if (json.feed?.entry) {
        return Array.isArray(json.feed.entry) ? json.feed.entry : [json.feed.entry];
    }

    return [];
}

/**
 * Fetches movies from a given API URL.
 * Returns a deduplicated array of normalized movie objects.
 */
export async function fetchMovies(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const json = await response.json();
    const rawItems = extractItems(json);

    // If RSS feed (newReleases, nowRentals), sort by date desc from "im:releaseDate"
    if (json.feed?.entry) {
        rawItems.sort((a, b) => {
            const dateA = a['im:releaseDate']?.label || a['im:releaseDate']?.attributes?.label;
            const dateB = b['im:releaseDate']?.label || b['im:releaseDate']?.attributes?.label;
            const timeA = dateA ? new Date(dateA).getTime() : 0;
            const timeB = dateB ? new Date(dateB).getTime() : 0;
            return timeB - timeA;
        });
    }

    // Deduplicate by ID
    const unique = Array.from(
        new Map(
            rawItems.map((item) => {
                const id = item.id?.attributes?.['im:id'] || item.id?.label || item.id;
                return [id, item];
            })
        ).values()
    );

    return unique.map(normalizeItem);
}
