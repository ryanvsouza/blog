// @nuxt/content returns datetimes as "YYYY-MM-DD HH:mm:ss" without a zone; they are UTC
export default (value: string | Date): Date => {
	if (value instanceof Date) return value;
	const hasZone = /(Z|[+-]\d{2}:?\d{2})$/.test(value);
	return new Date(hasZone ? value : `${value.replace(" ", "T")}Z`);
};
