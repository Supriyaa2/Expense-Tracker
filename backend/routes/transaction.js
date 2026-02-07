const { addExpense, getExpense, deleteExpense } = require('../controllers/expense');
const { addIncome, getIncomes, deleteIncome } = require('../controllers/income');
const auth = require('../middleware/auth');

const router = require('express').Router();

// 🔐 INCOME ROUTES (PROTECTED)
router.post('/add-income', auth, addIncome);
router.get('/get-incomes', auth, getIncomes);
router.delete('/delete-income/:id', auth, deleteIncome);

// 🔐 EXPENSE ROUTES (PROTECTED)
router.post('/add-expense', auth, addExpense);
router.get('/get-expenses', auth, getExpense);
router.delete('/delete-expense/:id', auth, deleteExpense);

module.exports = router;
