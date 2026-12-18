const CRAWLERS =
  /chatgpt-user|oai-searchbot|gptbot|perplexity-user|perplexitybot|claude-user|claude-searchbot|claudebot|bingbot|googlebot|applebot|duckduckbot|duckassistbot|yandexbot|meta-externalagent|bytespider/i;
const ASSET = /\.(?!(?:html?|txt|xml|md)$)[a-z0-9]{1,8}$/i;

interface WorkerEnv {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  PVUV_SITE?: string;
  PVUV_INGEST_TOKEN?: string;
}

interface WorkerCtx {
  waitUntil: (promise: Promise<unknown>) => void;
}

interface CfRequest extends Request {
  cf?: {
    asn?: number;
    asOrganization?: string;
  };
}

const worker = {
  async fetch(request: CfRequest, env: WorkerEnv, ctx: WorkerCtx): Promise<Response> {
    const response = await env.ASSETS.fetch(request);

    const ua = request.headers.get("user-agent") ?? "";
    const path = new URL(request.url).pathname;

    if (
      (request.method === "GET" || request.method === "HEAD") &&
      CRAWLERS.test(ua) &&
      !path.startsWith("/api/") &&
      !path.startsWith("/_") &&
      !ASSET.test(path) &&
      env.PVUV_SITE &&
      env.PVUV_INGEST_TOKEN
    ) {
      ctx.waitUntil(
        fetch(`https://api.pvuv.ai/v1/sites/${env.PVUV_SITE}/crawler_hits`, {
          method: "POST",
          headers: {
            authorization: `Bearer ${env.PVUV_INGEST_TOKEN}`,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            hits: [
              {
                ua,
                path,
                ip: request.headers.get("cf-connecting-ip"),
                status: response.status,
                asn: request.cf?.asn,
                as_org: request.cf?.asOrganization,
                ts: Date.now(),
              },
            ],
          }),
        }).catch(() => {}),
      );
    }

    return response;
  },
};

export default worker;
