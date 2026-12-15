const express = require('express');
const Controller = require('./controllers/controller');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: false }));

app.use(express.json());

app.post('/', Controller.landingPage);
app.post('/register', Controller.register);
app.post('/login', Controller.login);
app.post('/products', Controller.postAddProduct);
app.post('/categories', Controller.postAddCategory);
app.get('/products', Controller.getAllProducts);
app.get('/products/:id', Controller.getProductsById);
app.get('/categories', Controller.getAllCategories);
app.get('/categories/:id', Controller.getCategoriesById);
app.get('/pub/products', Controller.PublicAllProduct);
app.get('/pub/products/:id', Controller.PublicAllProductById);
app.put('/products/:id', Controller.UpdateProductById);
app.put('/categories/:id', Controller.UpdateCategoryById);
app.delete('/products/:id', Controller.deleteProductById);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});