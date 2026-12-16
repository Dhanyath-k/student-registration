const express = require('express');
const { getHealth, getDepartments } = require('../controllers/publicController');

const router = express.Router();

router.get('/health', getHealth);
router.get('/departments', getDepartments);

module.exports = router;
