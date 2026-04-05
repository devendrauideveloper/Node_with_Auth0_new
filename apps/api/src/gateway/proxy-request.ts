import type { Request } from "express";

function buildTargetUrl(serviceUrl: string, req: Request) {
  const servicePath = req.params[0] ?? "";
  const targetUrl = new URL(servicePath, `${serviceUrl.replace(/\/$/, "")}/`);

  for (const [key, value] of Object.entries(req.query)) {
    if (Array.isArray(value)) {
      for (const entry of value) {
        targetUrl.searchParams.append(key, String(entry));
      }
      continue;
    }

    if (value !== undefined) {
      targetUrl.searchParams.set(key, String(value));
    }
  }

  return targetUrl;
}

function getProxyHeaders(req: Request) {
  const headers = new Headers();

  if (req.headers.accept) {
    headers.set("accept", req.headers.accept);
  }

  if (req.headers["content-type"]) {
    headers.set("content-type", req.headers["content-type"]);
  }

  if (req.headers.cookie) {
    headers.set("cookie", req.headers.cookie);
  }

  return headers;
}

export async function proxyRequest(serviceUrl: string, req: Request) {
  const targetUrl = buildTargetUrl(serviceUrl, req);
  const method = req.method.toUpperCase();
  const shouldSendBody = !["GET", "HEAD"].includes(method);

  return fetch(targetUrl, {
    method,
    headers: getProxyHeaders(req),
    body: shouldSendBody ? JSON.stringify(req.body ?? {}) : undefined,
  });
}
