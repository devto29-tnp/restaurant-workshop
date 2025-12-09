import { Kafka } from "kafkajs";

export const kafka = new Kafka({
  clientId: "api-service",
  brokers: ["localhost:9092"],
});

export const producer = kafka.producer();
await producer.connect();
