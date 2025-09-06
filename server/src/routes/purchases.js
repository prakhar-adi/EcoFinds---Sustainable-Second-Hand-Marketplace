const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { checkout, getPurchases } = require('../controllers/purchaseController');

router.post('/', auth, checkout);
router.get('/', auth, getPurchases);

module.exports = router;
