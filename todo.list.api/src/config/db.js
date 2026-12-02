import knex from "knex";
import knexConfig from "./knexfile.js";

// Satu instance untuk seluruh aplikasi (connection pool dipakai bersama)
const db = knex(knexConfig);

export default db;
