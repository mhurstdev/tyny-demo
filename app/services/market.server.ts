import type { TCell, TCellId } from '~/state/market/graph/types';

import {
	MEDIA_TYPES,
	YEARS,
	grandTotalId,
	shareId,
	totalId,
	valueId,
	yoyId,
} from '~/state/market/data/market-config';
import { ComputationType } from '~/state/market/graph/computation';
import { CellType } from '~/state/market/graph/types';

// Deterministic pseudo-value so the (large) grid is varied but reproducible —
// no Math.random, so the same id always yields the same starting figure.
const seededValue = (id: string, subIndex: number, year: number) => {
	let hash = 2166136261;
	for (let i = 0; i < id.length; i++) {
		hash ^= id.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	const jitter = ((hash >>> 0) % 1000) / 1000; // 0..1
	const base = 80 + subIndex * 30 + (year - YEARS[0]!) * 4;
	return Math.round(base + jitter * 120);
};

const buildCells = (): Record<TCellId, TCell> => {
	const cells: TCell[] = [];

	for (const year of YEARS) {
		// One grand total per year (the "column") = sum of every media total.
		cells.push({
			type: CellType.Computed,
			id: grandTotalId(year),
			value: undefined,
			computationType: ComputationType.Sum,
			dependencies: MEDIA_TYPES.map((media) => totalId(media.key, year)),
		});

		for (const media of MEDIA_TYPES) {
			// Media-type total = sum of its sub-type input values.
			cells.push({
				type: CellType.Computed,
				id: totalId(media.key, year),
				value: undefined,
				computationType: ComputationType.Sum,
				dependencies: media.subTypes.map((sub) =>
					valueId(media.key, sub.key, year),
				),
			});

			media.subTypes.forEach((sub, subIndex) => {
				const inputId = valueId(media.key, sub.key, year);

				// Editable input value.
				cells.push({
					type: CellType.Input,
					id: inputId,
					value: seededValue(inputId, subIndex, year),
				});

				// Market share = this value / the column grand total.
				cells.push({
					type: CellType.Computed,
					id: shareId(media.key, sub.key, year),
					value: undefined,
					computationType: ComputationType.Share,
					dependencies: [inputId, grandTotalId(year)],
				});

				// YOY growth (every year except the first, which has no prior).
				if (year !== YEARS[0]) {
					cells.push({
						type: CellType.Computed,
						id: yoyId(media.key, sub.key, year),
						value: undefined,
						computationType: ComputationType.YOY,
						dependencies: [
							valueId(media.key, sub.key, year - 1),
							inputId,
						],
					});
				}
			});
		}
	}

	return Object.fromEntries(
		cells.map((cell) => [cell.id, cell] as const),
	) as Record<TCellId, TCell>;
};

const cells = buildCells();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getMarketByName = async (_name: string) => {
	return { cells };
};

export const marketService = {
	getMarketByName,
};
