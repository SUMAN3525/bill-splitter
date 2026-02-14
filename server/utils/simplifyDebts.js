// Greedy algorithm to minimize cash flow

const simplifyDebts = (balances) => {
    // balances: { memberId: amount }
    // amount > 0: member should receive money
    // amount < 0: member should pay money

    const creditors = [];
    const debtors = [];

    for (const memberId in balances) {
        if (balances[memberId] > 0.01) { // Floating point tolerance
            creditors.push({ memberId, amount: balances[memberId] });
        } else if (balances[memberId] < -0.01) {
            debtors.push({ memberId, amount: balances[memberId] });
        }
    }

    // Sort to optimize? Not strictly necessary for basic minimizing, but helps.
    // The core idea is to match max debtor with max creditor.

    const transactions = [];

    // Helper to sort
    const sort = () => {
        creditors.sort((a, b) => b.amount - a.amount); // Descending
        debtors.sort((a, b) => a.amount - b.amount);   // Ascending (most negative first)
    };

    while (creditors.length > 0 && debtors.length > 0) {
        sort();

        const creditor = creditors[0];
        const debtor = debtors[0];

        const amount = Math.min(creditor.amount, -debtor.amount);

        transactions.push({
            from: debtor.memberId,
            to: creditor.memberId,
            amount: Number(amount.toFixed(2))
        });

        creditor.amount -= amount;
        debtor.amount += amount;

        if (creditor.amount < 0.01) creditors.shift();
        if (debtor.amount > -0.01) debtors.shift();
    }

    return transactions;
};

module.exports = simplifyDebts;
