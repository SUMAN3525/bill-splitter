const express = require('express');
const router = express.Router();
const { createGroup, getGroups, getGroup, addMember } = require('../controllers/groupController');

router.route('/').post(createGroup).get(getGroups);
router.route('/:id').get(getGroup);
router.route('/:id/members').post(addMember);

module.exports = router;
