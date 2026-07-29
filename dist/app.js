"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildApp = buildApp;
const fastify_1 = __importDefault(require("fastify"));
const logger_1 = require("./config/logger");
const env_1 = require("./config/env");
const modules_1 = require("./modules");
const request_logger_1 = require("./shared/logger/request.logger");
function buildApp() {
    const app = (0, fastify_1.default)({ logger: logger_1.logger });
    app.addHook("onRequest", async (request, reply) => {
        (0, request_logger_1.logRequest)(request, reply);
    });
    app.get("/", async () => ({
        message: `${env_1.env.APP_NAME} is running`,
        environment: env_1.env.NODE_ENV,
    }));
    (0, modules_1.registerModules)(app);
    return app;
}
