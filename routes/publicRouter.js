const router = require('express').Router();
const PublicController = require('../controllers/publicController');

router.get('/pub/products', PublicController.publicAllProduct);
router.get('/pub/products/:id', PublicController.publicAllProductById);
router.get('/pub/categories', PublicController.publicAllCategory);

module.exports = router;