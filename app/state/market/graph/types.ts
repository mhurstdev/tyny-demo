import type { TComputationType } from './computation';
import type { TAsConstEnum, TBrand } from '~/types/global-types';

export type TCellId = TBrand<string, 'CellId'>;
export type TCellValue = number | undefined;
export type TResolvedCellValue = NonNullable<TCellValue>;

export const CellType = {
	Input: 'input',
	Computed: 'computed',
} as const;
export type TCellType = TAsConstEnum<typeof CellType>;

type TCellBase = {
	id: TCellId;
	value: TCellValue;
	error?: string;
	warning?: string;
};

export type TInputCell = TCellBase & { type: typeof CellType.Input };

export type TComputedCell = TCellBase & {
	type: typeof CellType.Computed;
	dependencies: TCellId[];
	computationType: TComputationType;
};

export type TCell = TInputCell | TComputedCell;
