import { makeRouteHandler } from "@keystatic/next/route-handler";
import { cmsAvailable } from "@/lib/cms-guard";
import config from "../../../../../keystatic.config";

const handlers = () => makeRouteHandler({ config });
const closed = () => new Response("Not found", { status: 404 });

export async function GET(request: Request) {
  return cmsAvailable() ? handlers().GET(request) : closed();
}

export async function POST(request: Request) {
  return cmsAvailable() ? handlers().POST(request) : closed();
}
