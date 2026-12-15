const express = require('express');
const router = express.Router();
const { MainController } = require('../controllers');
const productRouter = require('./productRouter');
const categoryRouter = require('./categoryRouter');

router.get('/', MainController.home);
router.use('/products', productRouter);
router.use('/categories', categoryRouter);

module.exports = router;