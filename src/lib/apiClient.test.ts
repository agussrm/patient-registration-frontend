import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { apiFetch } from "./apiClient";

const ACCESS_TOKEN = import.meta.env.VITE_API_ACCESS_TOKEN;

function mockFetchOnce(body: unknown = {}) {
  const response = new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response));
}

describe("apiFetch", () => {
  beforeEach(() => {
    expect(ACCESS_TOKEN).toBeTruthy();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("attaches the access token as a Bearer Authorization header", async () => {
    mockFetchOnce();
    await apiFetch("/patients");

    const [, options] = vi.mocked(fetch).mock.calls[0];
    const headers = options?.headers as Record<string, string>;
    expect(headers.Authorization).toBe(`Bearer ${ACCESS_TOKEN}`);
  });

  it("attaches the Authorization header on FormData requests too, without forcing a JSON Content-Type", async () => {
    mockFetchOnce();
    const formData = new FormData();
    await apiFetch("/patients", { method: "POST", body: formData });

    const [, options] = vi.mocked(fetch).mock.calls[0];
    const headers = options?.headers as Record<string, string>;
    expect(headers.Authorization).toBe(`Bearer ${ACCESS_TOKEN}`);
    expect(headers["Content-Type"]).toBeUndefined();
  });
});