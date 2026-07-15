const { DatabaseSync } = require("node:sqlite");
const path = require("path");

const databasePath = path.join(__dirname, "store.db");

const db = new DatabaseSync(databasePath);

module.exports = db;
