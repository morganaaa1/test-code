import { Elysia } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .get("/", () => "Hello World")
  .get("/users", async () => {
    try {
      return await db.select().from(users);
    } catch (error: any) {
      return { error: error.message };
    }
  })
  .post("/users", async ({ body }) => {
    try {
      const { name, email } = body as { name: string; email: string };
      if (!name || !email) {
        return { error: "Name and email are required" };
      }
      await db.insert(users).values({ name, email });
      return { success: true };
    } catch (error: any) {
      return { error: error.message };
    }
  })
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
