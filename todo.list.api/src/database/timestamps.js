// created_at & updated_at. updated_at otomatis berubah saat baris di-update (MySQL).
export function timestamps(knex, table) {
  table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
  table
    .timestamp("updated_at")
    .notNullable()
    .defaultTo(knex.raw("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"));
}
