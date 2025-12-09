import { Elysia } from "elysia";
import { db } from "./db";
import { orders } from "./schema";
import { producer } from "./kafka";

const app = new Elysia();

app.post("/order", async ({ body }) => {
  const { menu, customer } = body;

  const result = await db.insert(orders).values({
    menu,
    customer,
    status: "created"
  }).returning();

  await producer.send({
    topic: "order_created",
    messages: [{ value: JSON.stringify(result[0]) }]
  });

  return { ok: true, order: result[0] };
});

app.listen(3000);
console.log("API running on :3000");
