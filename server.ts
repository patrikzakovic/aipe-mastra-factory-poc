import express from "express";

const app = express();
app.use(express.json());

const transactions = [
  { id: 1, description: "TESCO", amount: -45.5 },
  { id: 2, description: "Salary", amount: 2500 },
  { id: 3, description: "Netflix", amount: -12.99 },
];

app.get("/transactions", (_req, res) => {
  res.json(transactions);
});

app.listen(3000, () => {
  console.log("API running on port 3000");
});
