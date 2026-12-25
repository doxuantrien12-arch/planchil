import { PGlite } from "@electric-sql/pglite";
import fs from "node:fs";
import assert from "node:assert/strict";
const db = new PGlite();
await db.exec(
  `create role anon; create role authenticated;create schema auth; create table auth.users (id uuid primary key);create function auth.uid() returns uuid language sql as $$select current_setting('test.uid')::uuid$$; grant usage on schema auth to authenticated;`,
);
const sql = fs.readFileSync("supabase/schema.sql", "utf8");
await db.exec(sql);
await db.exec(sql);
const a = "00000000-0000-4000-a000-000000000001",
  b = "00000000-0000-4000-a000-000000000002";
await db.exec(
  `insert into auth.users values ('${a}'),('${b}');set role authenticated; set test.uid='${a}';insert into sprout_progress values ('${a}',1,'{}'); set test.uid='${b}'`,
);
assert.equal((await db.query("select * from sprout_progress")).rows.length, 0);
assert.equal(
  (await db.query("update sprout_progress set revision=2 returning *")).rows
    .length,
  0,
);
await assert.rejects(
  db.exec(`insert into sprout_progress values ('${a}',2,'{}')`),
  /row-level security/,
);
await db.exec("set role anon");
await assert.rejects(
  db.exec("select * from sprout_progress"),
  /permission denied/,
);
console.log("RLS OK");
