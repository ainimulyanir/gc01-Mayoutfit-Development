const Controller = require('../controllers/categoryController');
const router = require('express').Router();

router.post('/', Controller.postAddCategory);
router.get('/', Controller.getAllCategories);
router.put('/:id', Controller.updateCategoryById);
router.delete('/:id', Controller.deleteCategoryById);

module.exports = router;