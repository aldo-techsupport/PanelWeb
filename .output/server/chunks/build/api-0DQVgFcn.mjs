//#region app/services/api.ts
/** Deep clone so mock state can never be mutated through UI references. */
function clone(value) {
	return typeof structuredClone === "function" ? structuredClone(value) : JSON.parse(JSON.stringify(value));
}
var randomBetween = (min, max) => Math.floor(min + Math.random() * (max - min));
/** Simulate realistic REST latency for mock reads. */
function mockResult(producer, ms) {
	const latency = ms ?? randomBetween(220, 560);
	return new Promise((resolve) => setTimeout(() => resolve(producer()), latency));
}
/** Simulate a slower mutating operation (create / delete / restart / ...). */
function mockMutation(producer, ms) {
	const latency = ms ?? randomBetween(500, 1100);
	return new Promise((resolve) => setTimeout(() => resolve(producer()), latency));
}

export { mockResult as a, clone as c, mockMutation as m };
//# sourceMappingURL=api-0DQVgFcn.mjs.map
