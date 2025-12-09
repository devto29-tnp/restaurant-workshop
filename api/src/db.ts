import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";

const client = new Client({
  connectionString: "postgres://user:pass@localhost:5432/restaurant"
});

await client.connect();
export const db = drizzle(client);
