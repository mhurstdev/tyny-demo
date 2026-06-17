import type { TCellId } from '../graph/types';

// Shared view/data config. The store builder (market.server.ts) and the grid
// view (route.tsx) both derive ids from the helpers here so the two can never
// drift out of sync.

// Stress-test range: 1999–2046 inclusive (48 year columns).
const FIRST_YEAR = 1999;
const LAST_YEAR = 2046;
export const YEARS: number[] = Array.from(
	{ length: LAST_YEAR - FIRST_YEAR + 1 },
	(_, i) => FIRST_YEAR + i,
);

export type TSubType = { key: string; label: string };
export type TMediaType = {
	key: string;
	name: string;
	category: string;
	subTypes: TSubType[];
};

// ~15 sub-type rows across 6 media types (3+2+3+2+3+2).
export const MEDIA_TYPES: TMediaType[] = [
	{
		key: 'tv',
		name: 'TV',
		category: 'Video',
		subTypes: [
			{ key: 'linear', label: 'Linear' },
			{ key: 'digital', label: 'Digital' },
			{ key: 'addressable', label: 'Addressable' },
		],
	},
	{
		key: 'ooh',
		name: 'Out of Home',
		category: 'Outdoor',
		subTypes: [
			{ key: 'classic', label: 'Classic' },
			{ key: 'digital', label: 'Digital (DOOH)' },
		],
	},
	{
		key: 'audio',
		name: 'Audio',
		category: 'Audio',
		subTypes: [
			{ key: 'radio', label: 'Radio' },
			{ key: 'podcast', label: 'Podcast' },
			{ key: 'streaming', label: 'Streaming' },
		],
	},
	{
		key: 'print',
		name: 'Print',
		category: 'Publishing',
		subTypes: [
			{ key: 'newspaper', label: 'Newspaper' },
			{ key: 'magazine', label: 'Magazine' },
		],
	},
	{
		key: 'online',
		name: 'Digital',
		category: 'Online',
		subTypes: [
			{ key: 'search', label: 'Search' },
			{ key: 'social', label: 'Social' },
			{ key: 'display', label: 'Display' },
		],
	},
	{
		key: 'cinema',
		name: 'Cinema',
		category: 'Video',
		subTypes: [
			{ key: 'standard', label: 'Standard' },
			{ key: 'premium', label: 'Premium' },
		],
	},
];

const cellId = (raw: string) => raw as TCellId;

// value:<media>:<sub>:<year>   — editable input
export const valueId = (media: string, sub: string, year: number) =>
	cellId(`value:${media}:${sub}:${year}`);

// yoy:<media>:<sub>:<year>     — year-over-year growth of the input
export const yoyId = (media: string, sub: string, year: number) =>
	cellId(`yoy:${media}:${sub}:${year}`);

// share:<media>:<sub>:<year>   — input as a % of the whole-column grand total
export const shareId = (media: string, sub: string, year: number) =>
	cellId(`share:${media}:${sub}:${year}`);

// total:<media>:<year>         — sum of a media type's sub-type values
export const totalId = (media: string, year: number) =>
	cellId(`total:${media}:${year}`);

// grand:<year>                 — sum of every media-type total (the column)
export const grandTotalId = (year: number) => cellId(`grand:${year}`);
