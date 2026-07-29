import { FastifyInstance } from "fastify";

export function registerModules(app: FastifyInstance) {
  app.get("/health", async () => ({
    status: "ok",
  }));
}
