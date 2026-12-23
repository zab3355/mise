import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchImage } from "./imageApi";

const imageResponse = (url: string | null) =>
  new Response(JSON.stringify({ url }), { status: 200, headers: { "Content-Type": "application/json" } });

let fetchMock: ReturnType<typeof vi.fn>;
beforeEach(() => {
  fetchMock = vi.fn(async () => imageResponse("https://images.example/dish.jpg"));
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe("fetchImage", () => {
  it("requests each prompt only once", async () => {
    const [first, second] = await Promise.all([fetchImage("cached ramen"), fetchImage("cached ramen")]);
    const third = await fetchImage("cached ramen");

    expect([first, second, third]).toEqual(Array(3).fill("https://images.example/dish.jpg"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("retries a prompt after a failed request", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));

    expect(await fetchImage("flaky curry")).toBeNull();
    expect(await fetchImage("flaky curry")).toBe("https://images.example/dish.jpg");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
