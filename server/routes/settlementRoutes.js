const express = require('express');
const router = express.Router();
const { getSettlement } = require('../controllers/settlementController');

router.route('/:groupId').get(getSettlement);

module.exports = router;
