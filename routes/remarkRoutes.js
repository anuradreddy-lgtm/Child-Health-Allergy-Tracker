const express = require('express');
const router = express.Router();
const { getRemarksByChildId, addRemark } = require('../controllers/remarkController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, addRemark);

router.route('/:childId')
    .get(protect, getRemarksByChildId);

module.exports = router;
