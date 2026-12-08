const formatDate = (date: Date | string | number, withTime = false): string => {
	const validDate = typeof date === "number" ? new Date(date) : parseDate(date);

	if (Number.isNaN(validDate.getTime())) {
		throw new Error("Invalid date provided");
	}

	const options: Intl.DateTimeFormatOptions = {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		// fixed zone so server and browser render the same date
		timeZone: "UTC",
		...(withTime && {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: false,
		}),
	};

	return new Intl.DateTimeFormat("pt-BR", options).format(validDate);
};

export default formatDate;
