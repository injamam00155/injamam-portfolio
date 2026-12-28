import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export interface PublicServiceCheck {
  id: string;
  name: string;
  host: string;
  ok: boolean;
  statusCode: number;
  latencyMs: number;
}

export interface FleetStatusResponse {
  checkedAt: string;
  services: PublicServiceCheck[];
}

// Public HTTPS endpoints only — never include IPs, ports, internal names, or admin subdomains.
const PUBLIC_SERVICES = [
  { id: "portfolio", name: "Portfolio Studio", host: "injamamhaque.com", url: "https://injamamhaque.com/" },
  { id: "ili-cms-demo", name: "ILI CMS Demo", host: "demo.ili-cms.injamam.dev", url: "https://demo.ili-cms.injamam.dev/" },
  { id: "topical", name: "TopicalHub", host: "topical.injamam.dev", url: "https://topical.injamam.dev/" },
  { id: "shariatpur", name: "1984 Event Platform", host: "1984.injamam.dev", url: "https://1984.injamam.dev/" },
  { id: "pirojpur", name: "Pirojpur Churashiyan", host: "pirojpur.churashiyan.com", url: "https://pirojpur.churashiyan.com/" },
];

const CACHE_TTL_MS = 60_000;
let cached: { at: number; payload: FleetStatusResponse } | null = null;

async function checkService(svc: (typeof PUBLIC_SERVICES)[number]): Promise<PublicServiceCheck> {
  const start = Date.now();
  try {
    let res = await fetch(svc.url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(svc.url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(4000),
        cache: "no-store",
      });
    }
    return {
      id: svc.id,
      name: svc.name,
      host: svc.host,
      ok: res.status >= 200 && res.status < 400,
      statusCode: res.status,
      latencyMs: Date.now() - start,
    };
  } catch {
    return {
      id: svc.id,
      name: svc.name,
      host: svc.host,
      ok: false,
      statusCode: 0,
      latencyMs: Date.now() - start,
    };
  }
}

export async function GET() {
  const now = Date.now();
  if (cached && now - cached.at < CACHE_TTL_MS) {
    return NextResponse.json(cached.payload, {
      headers: { "Cache-Control": "public, max-age=30, s-maxage=60" },
    });
  }

  const services = await Promise.all(PUBLIC_SERVICES.map(checkService));
  const payload: FleetStatusResponse = {
    checkedAt: new Date(now).toISOString(),
    services,
  };
  cached = { at: now, payload };

  return NextResponse.json(payload, {
    headers: { "Cache-Control": "public, max-age=30, s-maxage=60" },
  });
}
