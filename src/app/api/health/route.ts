import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

interface HealthCheck {
  status: "healthy" | "degraded" | "unhealthy";
  timestamp: string;
  version: string;
  uptime: number;
  checks: {
    database: "ok" | "error";
    ai_provider: "ok" | "error" | "not_configured";
    storage: "ok" | "error" | "not_configured";
  };
}

const startTime = Date.now();

export async function GET(): Promise<NextResponse<HealthCheck>> {
  const checks: HealthCheck["checks"] = {
    database: "ok",
    ai_provider: "not_configured",
    storage: "not_configured",
  };

  // Check AI provider configuration
  if (process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY.length > 0) {
    checks.ai_provider = "ok";
  } else if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.length > 0) {
    checks.ai_provider = "ok";
  }

  // Check Supabase configuration
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    checks.storage = "ok";
  }

  const dbCheckFailed = checks.database !== "ok";
  const aiCheckFailed = checks.ai_provider === "error";
  const storageCheckFailed = checks.storage === "error";
  const anyDegraded = checks.ai_provider === "not_configured" || checks.storage === "not_configured";
  const anyError = dbCheckFailed || aiCheckFailed || storageCheckFailed;

  let status: HealthCheck["status"] = "healthy";
  if (anyError) {
    status = "unhealthy";
  } else if (anyDegraded) {
    status = "degraded";
  }

  const uptime = Math.floor((Date.now() - startTime) / 1000);

  const response: HealthCheck = {
    status,
    timestamp: new Date().toISOString(),
    version: process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0",
    uptime,
    checks,
  };

  const httpStatus = status === "unhealthy" ? 503 : status === "degraded" ? 200 : 200;

  return NextResponse.json(response, { status: httpStatus });
}
