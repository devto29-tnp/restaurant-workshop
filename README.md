# restaurant-workshop
Kafka + Bun + Elysia + PostgreSQL
<br>
### step
1. clone project
2. cd restaurant-workshop
3. run command : <b><i>docker compose up -d</i></b>
4. start api (Producer) <br>
   4.1  cd api<br>
   4.2  run command : <b><i> bun run src/index.ts </i></b>
5. start kitchen (Consumer) <br>
   5.1  cd kitchen<br>
   5.2  run command : <b><i> bun run src/index.ts </i></b>
6. call api for test create order<br>
   curl -X POST http://localhost:3000/order \ <br>
     -H "Content-Type: application/json" \ <br>
     -d '{"menu":"Pad Thai","customer":"Somchai"}'

