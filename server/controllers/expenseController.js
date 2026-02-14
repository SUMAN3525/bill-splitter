const Expense = require('../models/Expense');
const Member = require('../models/Member');

// @desc    Add new expense
// @route   POST /api/expenses
// @access  Public
const addExpense = async (req, res) => {
    try {
        const { title, amount, paidBy, participants, groupId } = req.body;

        // Validation could go here

        const expense = await Expense.create({
            title,
            amount,
            paidBy, // Member ID
            participants, // Array of Member IDs
            groupId
        });

        res.status(201).json(expense);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get expenses by group
// @route   GET /api/expenses/group/:groupId
// @access  Public
const getExpensesByGroup = async (req, res) => {
    try {
        const expenses = await Expense.find({ groupId: req.params.groupId })
            .populate('paidBy', 'name')
            .populate('participants', 'name');
        
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addExpense,
    getExpensesByGroup,
};
