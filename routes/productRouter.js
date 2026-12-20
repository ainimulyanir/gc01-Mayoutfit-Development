const router = require('express').Router();
const Controller = require('../controllers/productController');
const { authorizationProduct, authorizationAdminOnly } = require('../middlewares/authorization');
const upload = require('../middlewares/multer');


router.post('/', upload.single('image'), Controller.postAddProduct);
router.get('/', Controller.getAllProducts);
router.get('/:id', Controller.getProductsById);
router.put('/:id', authorizationProduct, Controller.updateProductById);
router.patch('/:id', authorizationProduct, upload.single('image'), Controller.updateProductImage);
router.delete('/:id', authorizationProduct, authorizationAdminOnly, Controller.deleteProductById);

module.exports = router;