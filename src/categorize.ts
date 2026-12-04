export function categorizeTransaction(description: string) {
  switch (description) {
    case "TESCO":
      return "Groceries";
    case "Netflix":
      return "Entertainment";
    case "Salary":
      return "Income";
    default:
      return "Other";
  }
}
