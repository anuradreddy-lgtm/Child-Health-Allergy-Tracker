const express = require('express');
const router = express.Router();
const { getChildren, getChildById, addChild, updateChild, deleteChild } = require('../controllers/childController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getChildren)
    .post(protect, admin, addChild);

router.route('/:id')
    .get(protect, getChildById)
    .put(protect, admin, updateChild)
    .delete(protect, admin, deleteChild);

module.exports = router;
