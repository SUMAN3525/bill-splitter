export const calculateSplit = (amount, participants) => {
    if (!amount || !participants || participants.length === 0) return 0;
    return (amount / participants.length).toFixed(2);
};
