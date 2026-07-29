import Fastify from "fastify";
import { logger } from "./config/logger";
import { env } from "./config/env";
import { registerModules } from "./modules";
import { logRequest } from "./shared/logger/request.logger";

export function buildApp() {
  const app = Fastify({ logger });

  app.addHook("onRequest", async (request, reply) => {
    logRequest(request, reply);
  });

  app.get("/", async () => ({
    message: `${env.APP_NAME} is running`,
    environment: env.NODE_ENV,
  }));

  registerModules(app);

  return app;
}
