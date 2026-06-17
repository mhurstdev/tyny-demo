import type { TResult } from '~/types/global-types';

export const ok = <TValue>(value: TValue): TResult<TValue, never> => ({
	ok: true,
	value,
});

export const err = <TError>(error: TError): TResult<never, TError> => ({
	ok: false,
	error,
});
