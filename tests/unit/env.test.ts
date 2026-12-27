import { describe, expect, it, beforeEach, afterEach } from "vitest";
import {
  getServerEnv,
  resetServerEnvCache,
  EnvironmentValidationError,
} from "@/lib/env/server";
import {
  getPublicEnv,
  PublicEnvironmentValidationError,
} from "@/lib/env/public";

const VALID_ENV = {
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_example",
};

function setEnv(values: Record<string, string | undefined>): void {
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }
}

describe("environment validation", () => {
  const original = { ...process.env };

  beforeEach(() => {
    resetServerEnvCache();
    setEnv({
      NEXT_PUBLIC_SUPABASE_URL: VALID_ENV.NEXT_PUBLIC_SUPABASE_URL,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
        VALID_ENV.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      SUPABASE_SERVICE_ROLE_KEY: undefined,
      NEXROUTER_API_KEY: undefined,
      NEXROUTER_BASE_URL: undefined,
      NEXROUTER_MODEL: undefined,
      NEXROUTER_MODEL_ECONOMY: undefined,
      NEXROUTER_MODEL_STANDARD: undefined,
      NEXROUTER_MODEL_REASONING: undefined,
      NEXROUTER_TIMEOUT_MS: undefined,
    });
  });

  afterEach(() => {
    process.env = { ...original };
    resetServerEnvCache();
  });

  it("accepts valid public Supabase configuration", () => {
    const env = getPublicEnv();
    expect(env.NEXT_PUBLIC_SUPABASE_URL).toBe(VALID_ENV.NEXT_PUBLIC_SUPABASE_URL);
    expect(env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY).toBe(
      VALID_ENV.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    );
  });

  it("rejects a missing Supabase URL", () => {
    setEnv({ NEXT_PUBLIC_SUPABASE_URL: undefined });
    expect(() => getPublicEnv()).toThrow(PublicEnvironmentValidationError);
  });

  it("rejects a malformed Supabase URL", () => {
    setEnv({ NEXT_PUBLIC_SUPABASE_URL: "not-a-url" });
    expect(() => getPublicEnv()).toThrow(PublicEnvironmentValidationError);
  });

  it("rejects a missing publishable key", () => {
    setEnv({ NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: undefined });
    expect(() => getPublicEnv()).toThrow(PublicEnvironmentValidationError);
  });

  it("applies safe defaults for optional server settings", () => {
    const env = getServerEnv();
    expect(env.NEXROUTER_BASE_URL).toBe("https://api.nexrouter.ai/v1");
    expect(env.NEXROUTER_TIMEOUT_MS).toBe(60000);
    expect(env.SUPABASE_SERVICE_ROLE_KEY).toBeUndefined();
    expect(env.NEXROUTER_MODEL).toBeUndefined();
  });

  it("never includes secret values in validation error messages", () => {
    setEnv({ NEXROUTER_TIMEOUT_MS: "not-a-number" });
    try {
      getServerEnv();
      expect.unreachable("expected validation to fail");
    } catch (error) {
      expect(error).toBeInstanceOf(EnvironmentValidationError);
      const message = (error as Error).message;
      expect(message).toContain("NEXROUTER_TIMEOUT_MS");
      expect(message).not.toContain(VALID_ENV.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
    }
  });

  it("accepts a configured NexRouter model", () => {
    setEnv({
      NEXROUTER_API_KEY: "test-key-placeholder",
      NEXROUTER_MODEL: "test-model",
    });
    const env = getServerEnv();
    expect(env.NEXROUTER_MODEL).toBe("test-model");
  });
});
