import { timestamps } from "../timestamps.js";

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
  return knex.schema.createTable("todos", (table) => {
    table.increments("id");
    table
      .integer("user_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE"); // Jika user dihapus, semua todo miliknya ikut terhapus
    table.string("title", 255).notNullable();
    table.text("description").nullable();
    table.boolean("is_completed").notNullable().defaultTo(false);
    timestamps(knex, table);

    // Index eksplisit: query "todo milik user X" (dan filter status) jadi cepat
    table.index(
      ["user_id", "is_completed"],
      "todos_user_id_is_completed_index",
    );
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTableIfExists("todos");
}
