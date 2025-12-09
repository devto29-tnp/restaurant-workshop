# restaurant-workshop
Kafka + Bun + Elysia + PostgreSQL
<br>
### step
1. clone project
2. cd restaurant-workshop
3. run command : <b><i>docker compose up -d</i></b>
4. start api (Producer) <br>
   4.1  cd api<br>
   4.2  run command : <b><i> bun install </i></b><br>
   4.3  run command : <b><i> bun run src/index.ts </i></b><br>
5. create table orders <br>
   5.1  run command : <b><i> bunx drizzle-kit generate </i></b>
   5.2  run command : <b><i> bunx drizzle-kit push </i></b>
6. start kitchen (Consumer) <br>
   6.1  cd kitchen<br>
   6.2  run command : <b><i> bun install </i></b><br>
   6.3  run command : <b><i> bun run src/index.ts </i></b><br>
7. call api for test create order<br>
   curl -X POST http://localhost:3000/order \ <br>
     -H "Content-Type: application/json" \ <br>
     -d '{"menu":"Pad Thai","customer":"Somchai"}' <br>

<img width="2124" height="670" alt="image" src="https://github.com/user-attachments/assets/ee6bd887-ca84-41a7-8910-387f4b616575" /> <br><br>
<img width="2124" height="670" alt="Screenshot 2568-12-10 at 00 52 21" src="https://github.com/user-attachments/assets/ebc844d4-e481-4cf2-9a25-3f4eefe69d47" />




