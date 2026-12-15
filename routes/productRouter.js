const express = require('express');
const router = express.Router();
const { ProductController } = require('../controllers');

router.get('/', ProductController.list);
router.get('/add', ProductController.addForm);
router.post('/add', ProductController.create);
router.get('/:id', ProductController.detail);
router.get('/:id/edit', ProductController.editForm);
router.post('/:id/edit', ProductController.update);
router.post('/:id/delete', ProductController.delete);

module.exports = router;