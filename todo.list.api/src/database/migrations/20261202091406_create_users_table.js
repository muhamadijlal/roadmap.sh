import { timestamps } from "../timestamps.js";

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
  return knex.schema.createTable("users", (table) => {
    table.increments("id");
    table.string("name", 100).notNullable();
    table.string("email", 150).notNullable().unique("users_email_unique");
    table.string("password", 255).notNullable();
    timestamps(knex, table);
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTableIfExists("users");
}
