import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

const recipe = (name: string, withVegan = true) => ({
  data: {
    name,
    description: "A test dish.",
    cookTimeMinutes: 20,
    difficulty: "Easy",
    servings: 4,
    variants: {
      base: { ingredients: [{ name: "rice", quantity: 2, unit: "cup" }] },
      ...(withVegan ? { vegan: { ingredients: [{ name: "tofu", quantity: 400, unit: "g" }] } } : {}),
    },
    instructions: [{ step: 1, text: "Cook the rice." }],
    image: { alt: `${name} in a bowl`, prompt: "internal image search prompt" },
  },
  meta: { provider: "test" },
});

const json = (body: unknown) => new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" } });
let fetchMock: ReturnType<typeof vi.fn>;
const recipeCalls = () => fetchMock.mock.calls.filter(([url]) => String(url).endsWith("/api/recipe"));

beforeEach(() => {
  fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url.endsWith("/api/image")) return json({ url: null });
    const { name } = JSON.parse(String(init?.body));
    return json(recipe(name, name !== "plain rice"));
  });
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

const ingredientRows = () => within(screen.getByRole("list", { name: "Ingredients" })).getAllByRole("listitem");

describe("App", () => {
  it("cooks an example dish with one click and shows each example once", async () => {
    render(<App />);
    const chips = screen.getAllByRole("button", { name: "penne alla vodka" });
    expect(chips).toHaveLength(1);

    await userEvent.click(chips[0]);

    expect(await screen.findByRole("heading", { name: "penne alla vodka" })).toBeInTheDocument();
    expect(recipeCalls()).toHaveLength(1);
    expect(screen.getByRole("textbox")).toHaveValue("penne alla vodka");
  });

  it("rescales ingredients locally when servings change", async () => {
    render(<App />);
    await userEvent.type(screen.getByRole("textbox"), "risotto{Enter}");
    await screen.findByRole("heading", { name: "risotto" });
    expect(ingredientRows()[0]).toHaveTextContent("2 cups");

    for (let i = 0; i < 4; i++) await userEvent.click(screen.getByRole("button", { name: "More servings" }));

    expect(screen.getByText("8 servings")).toBeInTheDocument();
    expect(ingredientRows()[0]).toHaveTextContent("4 cups");
    expect(recipeCalls()).toHaveLength(1);
  });

  it("falls back to the base ingredients when the selected variant is missing", async () => {
    render(<App />);
    await userEvent.type(screen.getByRole("textbox"), "risotto{Enter}");
    await screen.findByRole("heading", { name: "risotto" });
    await userEvent.click(screen.getByRole("tab", { name: /vegan/i }));
    expect(ingredientRows()[0]).toHaveTextContent("tofu");

    await userEvent.clear(screen.getByRole("textbox"));
    await userEvent.type(screen.getByRole("textbox"), "plain rice{Enter}");
    await screen.findByRole("heading", { name: "plain rice" });

    expect(ingredientRows()[0]).toHaveTextContent("rice");
  });

  it("does not show the internal image search prompt", async () => {
    render(<App />);
    await userEvent.type(screen.getByRole("textbox"), "risotto{Enter}");
    await screen.findByRole("heading", { name: "risotto" });

    expect(screen.queryByText("internal image search prompt")).not.toBeInTheDocument();
    expect(screen.queryByText(/visual prompt/i)).not.toBeInTheDocument();
  });

  it("shows the server's error message", async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.endsWith("/api/image")
        ? json({ url: null })
        : new Response(JSON.stringify({ error: "That doesn't look like a dish." }), { status: 422 }),
    );
    render(<App />);
    await userEvent.type(screen.getByRole("textbox"), "a poem{Enter}");

    expect(await screen.findByRole("alert")).toHaveTextContent("That doesn't look like a dish.");
  });

  it("shows a friendly message when the network is unreachable", async () => {
    fetchMock.mockImplementation(async (url: string) => {
      if (url.endsWith("/api/image")) return json({ url: null });
      throw new TypeError("Failed to fetch");
    });
    render(<App />);
    await userEvent.type(screen.getByRole("textbox"), "risotto{Enter}");

    expect(await screen.findByRole("alert")).toHaveTextContent(/network error/i);
  });

  it("cancels a superseded request and shows only the latest recipe", async () => {
    const signals: AbortSignal[] = [];
    fetchMock.mockImplementation(async (url: string, init?: RequestInit) => {
      if (url.endsWith("/api/image")) return json({ url: null });
      signals.push(init!.signal!);
      const { name } = JSON.parse(String(init?.body));
      if (name === "slow soup") {
        await new Promise((resolve) => setTimeout(resolve, 50));
        init!.signal!.throwIfAborted();
      }
      return json(recipe(name));
    });
    render(<App />);
    await userEvent.type(screen.getByRole("textbox"), "slow soup{Enter}");
    await userEvent.clear(screen.getByRole("textbox"));
    await userEvent.type(screen.getByRole("textbox"), "fast salad{Enter}");

    expect(await screen.findByRole("heading", { name: "fast salad" })).toBeInTheDocument();
    await new Promise((resolve) => setTimeout(resolve, 80));
    expect(screen.queryByRole("heading", { name: "slow soup" })).not.toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(signals[0].aborted).toBe(true);
  });

  it("keeps servings within bounds", async () => {
    render(<App />);
    await userEvent.type(screen.getByRole("textbox"), "risotto{Enter}");
    await screen.findByRole("heading", { name: "risotto" });
    const fewer = screen.getByRole("button", { name: "Fewer servings" });

    for (let i = 0; i < 3; i++) await userEvent.click(fewer);

    expect(screen.getByText("1 serving")).toBeInTheDocument();
    expect(fewer).toBeDisabled();
    expect(ingredientRows()[0]).toHaveTextContent("½ cup");
  });
});
