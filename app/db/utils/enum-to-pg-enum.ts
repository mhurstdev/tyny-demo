export const enumToPgEnum = <T extends Record<string, string>>(_enum: T) => {
	return Object.values(_enum) as [T[keyof T], ...T[keyof T][]];
};
