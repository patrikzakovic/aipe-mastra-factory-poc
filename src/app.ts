import express from "express";
import { categorizeTransaction } from "./categorize";

export const app = express();
app.use(express.json());

const transactions = [
  { id: 1, description: "TESCO", amount: -45.5 },
  { id: 2, description: "Salary", amount: 2500 },
  { id: 3, description: "Netflix", amount: -12.99 },
];

app.get("/transactions", (_req, res) => {
  res.json(
    transactions.map((transaction) => ({
      ...transaction,
      category: categorizeTransaction(transaction.description),
    })),
  );
});
