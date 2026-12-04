import { once } from "node:events";
import { createServer } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "./app";

describe("transaction API", () => {
  const server = createServer(app);
  let baseUrl: string;
  const expectedTransactions = [
    { id: 1, description: "TESCO", amount: -45.5, category: "Groceries" },
    { id: 2, description: "Salary", amount: 2500, category: "Income" },
    { id: 3, description: "Netflix", amount: -12.99, category: "Entertainment" },
  ];

  beforeAll(async () => {
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const address = server.address();
    if (address === null || typeof address === "string") {
      throw new Error("Expected an HTTP server address");
    }
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  });

  it("returns the original ordered transactions with categories as JSON", async () => {
    const response = await fetch(`${baseUrl}/transactions`);

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toMatch(/^application\/json\b/);
    expect(await response.json()).toEqual(expectedTransactions);
  });

  it("returns the same transactions on repeated requests", async () => {
    for (let request = 0; request < 2; request++) {
      const response = await fetch(`${baseUrl}/transactions`);

      expect(response.status).toBe(200);
      expect(await response.json()).toEqual(expectedTransactions);
    }
  });

  it("keeps unknown routes unavailable", async () => {
    const response = await fetch(`${baseUrl}/missing`);

    expect(response.status).toBe(404);
    await response.text();
  });
});
