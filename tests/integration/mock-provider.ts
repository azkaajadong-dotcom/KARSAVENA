import { createServer, type IncomingMessage, type Server } from "node:http";
import type { AddressInfo } from "node:net";

/**
 * Local OpenAI-compatible Chat Completions mock for integration tests.
 *
 * The built Next.js server is pointed at this mock via NEXROUTER_BASE_URL so
 * the real /api/ideas/[id]/analysis route, AI service, preflight, budget
 * reservation, attempt ledger and usage logging all run end to end — only the
 * remote provider is replaced.
 */

export interface MockChatResponse {
  status?: number;
  /** Assistant message content (string). */
  content?: string;
  /** Raw JSON body (used for error responses or custom payloads). */
  body?: unknown;
  /** Optional provider request id. */
  id?: string;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
  finish_reason?: string;
  /** Delay before responding (ms). */
  delayMs?: number;
  /** Custom headers (e.g. Retry-After). */
  headers?: Record<string, string>;
}

export interface MockChatRequest {
  model: string;
  messages: Array<{ role: string; content: string }>;
  raw: Record<string, unknown>;
}

type Handler = (request: MockChatRequest) => MockChatResponse | Promise<MockChatResponse>;

export interface MockProvider {
  baseUrl: string;
  requests: MockChatRequest[];
  setHandler(handler: Handler): void;
  close(): Promise<void>;
}

function okCompletion(request: MockChatRequest, response: MockChatResponse) {
  const id = response.id ?? `chatcmpl-mock-${Math.random().toString(36).slice(2, 10)}`;
  return {
    id,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model: request.model,
    choices: [
      {
        index: 0,
        message: { role: "assistant", content: response.content ?? "" },
        finish_reason: response.finish_reason ?? "stop",
      },
    ],
    usage: {
      prompt_tokens: response.usage?.prompt_tokens ?? 100,
      completion_tokens: response.usage?.completion_tokens ?? 50,
      total_tokens: response.usage?.total_tokens ?? 150,
    },
  };
}

async function readBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString("utf8");
}

export async function startMockProvider(initial: Handler): Promise<MockProvider> {
  let handler: Handler = initial;
  const requests: MockChatRequest[] = [];

  const server: Server = createServer(async (req, res) => {
    try {
      if (req.method !== "POST" || !req.url?.endsWith("/chat/completions")) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: { message: "not found", type: "invalid_request_error" } }));
        return;
      }
      const rawText = await readBody(req);
      let raw: Record<string, unknown> = {};
      try {
        raw = JSON.parse(rawText) as Record<string, unknown>;
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: { message: "invalid json", type: "invalid_request_error" } }));
        return;
      }
      const request: MockChatRequest = {
        model: typeof raw.model === "string" ? raw.model : "",
        messages: Array.isArray(raw.messages)
          ? (raw.messages as Array<{ role: string; content: string }>)
          : [],
        raw,
      };
      requests.push(request);

      const response = await handler(request);
      if (response.delayMs) {
        await new Promise((resolve) => setTimeout(resolve, response.delayMs));
      }
      const status = response.status ?? 200;
      res.writeHead(status, {
        "Content-Type": "application/json",
        ...(response.headers ?? {}),
      });
      if (status >= 400) {
        res.end(
          JSON.stringify(
            response.body ?? {
              error: { message: "provider error", type: "server_error", code: "mock_error" },
            },
          ),
        );
        return;
      }
      res.end(JSON.stringify(response.body ?? okCompletion(request, response)));
    } catch {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: { message: "mock provider failure" } }));
    }
  });

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address() as AddressInfo;
  return {
    baseUrl: `http://127.0.0.1:${address.port}/v1`,
    requests,
    setHandler(next) {
      handler = next;
    },
    async close() {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };
}

/** A valid IdeaAnalysisOutput JSON string for the v2 prompt schema. */
export function validIdeaAnalysisJson(overrides: Record<string, unknown> = {}): string {
  return JSON.stringify({
    summary: "A backpack with solar panels that charges devices outdoors.",
    purpose: "Keep devices charged while hiking without mains power.",
    problemSpace: "Outdoor device battery depletion.",
    targetAudience: ["Hikers"],
    keyCharacteristics: ["Solar panel integrated into a backpack"],
    potentialStrengths: ["Charges devices outdoors"],
    assumptionsToValidate: ["Hikers carry devices that need recharging"],
    uncertainties: ["Charging efficiency is not specified"],
    explorationQuestions: ["What charging output is needed?"],
    provenance: {
      providedByUser: ["Solar backpack for charging devices outdoors"],
      aiInferences: ["Hiking context from the provided target users"],
      unknowns: ["Charging capacity and weight"],
      needsValidation: ["Real-world charging efficiency"],
    },
    ...overrides,
  });
}
