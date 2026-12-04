import { describe, expect, it } from "vitest";
import { categorizeTransaction } from "./categorize";

describe("categorizeTransaction", () => {
  it.each([
    ["TESCO", "Groceries"],
    ["Netflix", "Entertainment"],
    ["Salary", "Income"],
    ["Unknown merchant", "Other"],
    ["", "Other"],
    ["TESCO Express", "Other"],
    ["netflix", "Other"],
    ["constructor", "Other"],
  ])("categorizes %j as %s", (description, category) => {
    expect(categorizeTransaction(description)).toBe(category);
  });
});
