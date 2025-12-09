import { Kafka } from "kafkajs";
import { db } from "./db";
import { orders } from "./schema";
import { eq } from "drizzle-orm";

const kafka = new Kafka({
  clientId: "kitchen-service",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({ groupId: "kitchen-group" });
const producer = kafka.producer();

await producer.connect();
await consumer.connect();

await consumer.subscribe({ topic: "order_created" });

await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value!.toString());
    console.log("👨‍🍳 เริ่มทำอาหาร:", order);

    // อัปเดตสถานะ cooking
    await db.update(orders)
      .set({ status: "cooking" })
      .where(eq(orders.id, order.id));

    await producer.send({
      topic: "order_cooking",
      messages: [{ value: JSON.stringify(order) }]
    });

    await new Promise(r => setTimeout(r, 3000));

    await db.update(orders)
      .set({ status: "done" })
      .where(eq(orders.id, order.id));

    await producer.send({
      topic: "order_done",
      messages: [{ value: JSON.stringify(order) }]
    });

    console.log("✅ เสร็จอาหาร:", order);
  }
});
