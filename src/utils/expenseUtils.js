
export const calculateTotalIncome = (transactions) => {
    return transactions
      .filter((item) => item.type === "income")
      .reduce((total, item) => total + Number(item.amount), 0);
  };
  
  export const calculateTotalExpenses = (transactions) => {
    return transactions
      .filter((item) => item.type === "expense")
      .reduce((total, item) => total + Number(item.amount), 0);
  };
  
  export const calculateWalletBalance = (transactions) => {
    return calculateTotalIncome(transactions) -
      calculateTotalExpenses(transactions);
  };
  
  export const getCategoryExpenses = (transactions) => {
    const expenses = transactions.filter(
      (item) => item.type === "expense"
    );
  
    return expenses.reduce((result, item) => {
      const category = item.category || "Other";
  
      result[category] = (result[category] || 0) +
        Number(item.amount);
  
      return result;
    }, {});
  };
  
  export const formatCurrency = (amount) => {
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  };
  