import type { TComputationType } from './computation';
import type { TCell, TCellValue } from './types';

import * as z from 'zod';

import { CellType } from './types';

export type TValidatorKey = typeof CellType.Input | TComputationType;

const validatorKey = (cell: TCell): TValidatorKey =>
	cell.type === CellType.Input ? cell.type : cell.computationType;

export const errorValidators: Partial<Record<TValidatorKey, z.ZodType>> = {
	[CellType.Input]: z.number(),
};

export const warningValidators: Partial<Record<TValidatorKey, z.ZodType>> = {
	[CellType.Input]: z.number().max(10_000),
};

const messageIfInvalid = (schema: z.ZodType, value: TCellValue) => {
	const result = schema.safeParse(value);
	if (result.success) return undefined;
	return result.error.issues[0]?.message ?? 'Invalid value';
};

export const validateCell = (cell: TCell) => {
	const key = validatorKey(cell);

	const errorSchema = errorValidators[key];
	cell.error = errorSchema
		? messageIfInvalid(errorSchema, cell.value)
		: undefined;

	const warningSchema = warningValidators[key];
	cell.warning =
		cell.error === undefined && warningSchema
			? messageIfInvalid(warningSchema, cell.value)
			: undefined;
};
