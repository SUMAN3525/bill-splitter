const Expense = require('../models/Expense');
const Member = require('../models/Member');
const simplifyDebts = require('../utils/simplifyDebts');

// @desc    Get settlement for a group
// @route   GET /api/settlements/:groupId
// @access  Public
const getSettlement = async (req, res) => {
    try {
        const groupId = req.params.groupId;
        const expenses = await Expense.find({ groupId });
        
        if (!expenses || expenses.length === 0) {
            return res.json([]);
        }

        // Calculate balances
        const balances = {}; // { memberId: amount }

        expenses.forEach(expense => {
            const paidBy = expense.paidBy.toString();
            const amount = expense.amount;
            const participants = expense.participants;
            
            if (participants.length === 0) return;

            const splitAmount = amount / participants.length;

            // Payer gets back full amount (conceptually, then we subtract their share)
            balances[paidBy] = (balances[paidBy] || 0) + amount;

            // Participants owe the split amount
            participants.forEach(participantId => {
                const pId = participantId.toString();
                balances[pId] = (balances[pId] || 0) - splitAmount;
            });
        });

        // Run simplification algorithm
        const settlements = simplifyDebts(balances);

        // Populate member details in settlement
        // settlements is array of { from, to, amount }
        // We need names
        
        // This part is tricky because simplifyDebts returns IDs. We need to fetch names.
        // Let's fetch all members of the group to map IDs to names.
        // Optimize: just fetch the members involved in settlements.
        
        // Actually, let's just populate the frontend with IDs and names if we can, 
        // OR we just send IDs and let frontend match (but frontend might not have all members loaded? It should).
        // A better API response includes names.

        const populatedSettlements = await Promise.all(settlements.map(async (s) => {
            const fromMember = await Member.findById(s.from);
            const toMember = await Member.findById(s.to);
            return {
                from: fromMember ? fromMember.name : s.from,
                to: toMember ? toMember.name : s.to,
                amount: s.amount
            };
        }));

        res.json(populatedSettlements);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getSettlement,
};
