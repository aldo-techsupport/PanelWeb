//#region app/mocks/helpers.ts
/** Small helpers used by mock data generators. */
function minutesAgo(minutes) {
	return (/* @__PURE__ */ new Date(Date.now() - minutes * 6e4)).toISOString();
}
function hoursAgo(hours) {
	return minutesAgo(hours * 60);
}
function daysAgo(days) {
	return hoursAgo(days * 24);
}
function daysFromNow(days) {
	return new Date(Date.now() + days * 864e5).toISOString();
}

export { daysFromNow as a, daysAgo as d, hoursAgo as h, minutesAgo as m };
//# sourceMappingURL=helpers-DOEFHo2z.mjs.map
