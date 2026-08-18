import { d as daysAgo } from './helpers-DOEFHo2z.mjs';
import { m as mockMutation, a as mockResult, c as clone } from './api-0DQVgFcn.mjs';

//#region app/mocks/databases.ts
var databases = [
	{
		id: "db-1",
		name: "example_com",
		engine: "mysql",
		user: "example_usr",
		host: "localhost",
		port: 3306,
		size: 412 * 1024 ** 2,
		status: "online",
		createdAt: daysAgo(214)
	},
	{
		id: "db-2",
		name: "test_com",
		engine: "mariadb",
		user: "test_usr",
		host: "localhost",
		port: 3306,
		size: 96 * 1024 ** 2,
		status: "online",
		createdAt: daysAgo(96)
	},
	{
		id: "db-3",
		name: "acme_blog",
		engine: "mysql",
		user: "acme_usr",
		host: "localhost",
		port: 3306,
		size: 1.3 * 1024 ** 3,
		status: "online",
		createdAt: daysAgo(410)
	},
	{
		id: "db-4",
		name: "analytics",
		engine: "postgresql",
		user: "analytics_rw",
		host: "localhost",
		port: 5432,
		size: 2.8 * 1024 ** 3,
		status: "online",
		createdAt: daysAgo(150)
	},
	{
		id: "db-5",
		name: "cache_main",
		engine: "redis",
		user: "",
		host: "localhost",
		port: 6379,
		size: 84 * 1024 ** 2,
		status: "online",
		createdAt: daysAgo(320)
	},
	{
		id: "db-6",
		name: "app_sessions",
		engine: "mongodb",
		user: "sessions_usr",
		host: "localhost",
		port: 27017,
		size: 260 * 1024 ** 2,
		status: "offline",
		createdAt: daysAgo(58)
	}
];
//#endregion
//#region app/services/databases.ts
var state = { databases: clone(databases) };
/**
* Databases service.
* Flask mapping later: GET/POST /api/databases, DELETE /api/databases/:id,
* POST /api/databases/:id/password, POST /api/databases/:id/backup
*/
var databasesService = {
	list() {
		return mockResult(() => clone(state.databases));
	},
	create(input) {
		return mockMutation(() => {
			const db = {
				id: `db-${Math.random().toString(36).slice(2, 8)}`,
				name: input.name,
				engine: input.engine,
				user: input.user,
				host: "localhost",
				port: 3306,
				size: 0,
				status: "online",
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.databases.unshift(db);
			return clone(db);
		}, 1300);
	},
	remove(id) {
		return mockMutation(() => {
			state.databases = state.databases.filter((d) => d.id !== id);
		}, 900);
	},
	changePassword(id, _password) {
		return mockMutation(() => {
			if (!state.databases.some((d) => d.id === id)) throw new Error("Database not found");
		}, 700);
	},
	backup(id) {
		return mockMutation(() => {
			const db = state.databases.find((d) => d.id === id);
			if (!db) throw new Error("Database not found");
			return { size: db.size };
		}, 1600);
	},
	restore(id) {
		return mockMutation(() => {
			if (!state.databases.some((d) => d.id === id)) throw new Error("Database not found");
		}, 1800);
	}
};

export { databasesService as d };
//# sourceMappingURL=databases-_MjaIEJl.mjs.map
