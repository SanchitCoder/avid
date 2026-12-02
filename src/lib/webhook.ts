import "server-only";
import { headers } from "next/headers";

export type Webhook = { url?: string; token?: string };

export async function visitorIp() {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
}

/** POSTs a lead as JSON. True only when the receiver answers with a 2xx status. */
export async function deliver(url: string, token: string | undefined, payload: object): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return true;
  } catch (error) {
    console.error("Lead webhook failed:", error instanceof Error ? error.message : error);
    return false;
  }
}
