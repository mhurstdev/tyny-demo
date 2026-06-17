export type TAnchorId = {
	anchorId?: string;
};

export type TBrand<TBase, TBrand> = TBase & { readonly __brand: TBrand };

export type TOk<TValue> = { ok: true; value: TValue };
export type TErr<TError> = { ok: false; error: TError };
export type TResult<TValue, TError = string> = TOk<TValue> | TErr<TError>;

export type TAsConstEnum<T extends Record<string, PropertyKey>> = T[keyof T];
