import type { TAsConstEnum, TResult } from '~/types/global-types';

import { err, ok } from '~/utils/result';

import {
	CellType,
	type TCell,
	type TCellId,
	type TCellValue,
	type TResolvedCellValue,
} from './types';

export const ComputationType = {
	Sum: 'sum',
	YOY: 'yoy',
	Share: 'share',
} as const;

export type TComputationType = TAsConstEnum<typeof ComputationType>;

export type TComputationResult = TResult<TResolvedCellValue, string>;

type TComputationFn = (values: TResolvedCellValue[]) => TComputationResult;

export const computations: Record<TComputationType, TComputationFn> = {
	[ComputationType.YOY]: ([previous, current]) => {
		if (previous === undefined || current === undefined) {
			return err('Missing dependencies');
		}

		if (previous === 0) {
			return err('Cannot compute growth when previous year is zero');
		}

		return ok(((current - previous) / previous) * 100);
	},
	[ComputationType.Sum]: (values) => {
		return ok(values.reduce((acc, val) => acc + val, 0));
	},
	[ComputationType.Share]: ([value, columnTotal]) => {
		if (value === undefined || columnTotal === undefined) {
			return err('Missing dependencies');
		}

		if (columnTotal === 0) {
			return err('Cannot compute share of an empty column');
		}

		return ok((value / columnTotal) * 100);
	},
};

type TInverseComputationResult = TResult<{
	dependencyId: TCellId;
	value: TCellValue;
}>;

type TInverseComputationFn = (params: {
	target: TCellValue;
	dependencies: (TCell | undefined)[];
}) => TInverseComputationResult;

export const inverseComputations: Partial<
	Record<TComputationType, TInverseComputationFn>
> = {
	[ComputationType.YOY]: ({ target, dependencies }) => {
		const [previous, current] = dependencies;

		if (!current || current.type !== CellType.Input) {
			return err('This growth has no editable value to change');
		}

		if (target === undefined) {
			return ok({ dependencyId: current.id, value: undefined });
		}

		if (!previous || previous.value === undefined) {
			return err('Previous year required for inverse solve');
		}

		if (previous.value === 0) {
			return err('Cannot solve growth from a base of zero');
		}

		return ok({
			dependencyId: current.id,
			value: previous.value * (1 + target / 100),
		});
	},
};
