"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logRequest = logRequest;
function logRequest(request, reply) {
    console.log(`[request] ${request.method} ${request.url}`);
}
