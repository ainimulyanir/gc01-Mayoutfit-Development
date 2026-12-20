const router = require('express').Router();
const AuthController = require('../controllers/authController');
const authentication = require('../middlewares/authentication');
const publicRouter = require('./publicRouter');
const productRouter = require('./productRouter');
const categoryRouter = require('./categoryRouter');

// Bebas akses tanpa token
router.use('/', publicRouter);

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

// Wajib token mulai dari baris ini ke bawah
router.use(authentication);

router.use('/products', productRouter);
router.use('/categories', categoryRouter);

module.exports = router;