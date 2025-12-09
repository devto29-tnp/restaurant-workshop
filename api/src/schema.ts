import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  menu: text("menu"),
  customer: text("customer"),
  status: text("status")
});
