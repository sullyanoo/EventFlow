"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerModules = registerModules;
function registerModules(app) {
    app.get("/health", async () => ({
        status: "ok",
    }));
}
