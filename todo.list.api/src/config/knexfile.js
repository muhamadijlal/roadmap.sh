import path from "node:path";
import env from "./env.js";

// CLI knex mengubah working directory ke folder file ini,
// jadi path dihitung relatif terhadap file ini (bukan cwd).
const database = path.resolve(import.meta.dirname, "../database");

export default {
  client: "mysql2",
  connection: {
    host: env.DB.host,
    port: env.DB.port,
    user: env.DB.user,
    password: env.DB.password,
    database: env.DB.name,
  },
  migrations: {
    directory: path.join(database, "migrations"),
    stub: path.join(database, "migration.stub"),
  },
};
