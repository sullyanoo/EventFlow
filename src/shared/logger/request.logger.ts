import { FastifyRequest, FastifyReply } from "fastify";

export function logRequest(request: FastifyRequest, reply: FastifyReply) {
  console.log(`[request] ${request.method} ${request.url}`);
}
