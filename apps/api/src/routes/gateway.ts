import { Router, type Request, type Response } from "express";

import { getGatewayServiceUrl } from "../gateway/service-registry.js";
import { proxyRequest } from "../gateway/proxy-request.js";

export function createGatewayRouter() {
  const router = Router();

  router.all("/:service/*", async (req: Request, res: Response) => {
    const serviceName = Array.isArray(req.params.service)
      ? req.params.service[0]
      : req.params.service;
    const serviceUrl = getGatewayServiceUrl(serviceName);

    if (!serviceUrl) {
      res.status(404).json({
        message: `Unknown gateway service: ${serviceName}`,
      });
      return;
    }

    const upstreamResponse = await proxyRequest(serviceUrl, req);
    const contentType = upstreamResponse.headers.get("content-type");

    if (contentType) {
      res.setHeader("content-type", contentType);
    }

    res.status(upstreamResponse.status).send(await upstreamResponse.text());
  });

  return router;
}
