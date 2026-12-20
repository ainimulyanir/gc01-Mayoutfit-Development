const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../models/index');
const { hashPassword } = require('../helpers/bcrypt');

beforeAll(async () => {

    //seeding user
    const users = require("../data/user.json")
    users.forEach(el => {
        delete el.id
        el.password = hashPassword(el.password)
        el.createdAt = el.updatedAt = new Date()
    })
    await sequelize.queryInterface.bulkInsert('Users', users, {})


    //seeding category
    const categories = require("../data/category.json")
    categories.forEach(el => {
        delete el.id
        el.createdAt = el.updatedAt = new Date()
    })
    await sequelize.queryInterface.bulkInsert('Categories', categories, {})


    //seeding product
    const products = require("../data/product.json")
    products.forEach(el => {
        delete el.id
        el.createdAt = el.updatedAt = new Date()
    })
    await sequelize.queryInterface.bulkInsert('Products', products, {})

})


afterAll(async () => {
    await sequelize.queryInterface.bulkDelete('Products', null, { restartIdentity: true, truncate: true, cascade: true })
    await sequelize.queryInterface.bulkDelete('Categories', null, { restartIdentity: true, truncate: true, cascade: true })
    await sequelize.queryInterface.bulkDelete('Users', null, { restartIdentity: true, truncate: true, cascade: true })
})


//public GET products
describe("GET /pub/products", () => {

    describe("GET /pub/products - Succeed", () => {

        //berhasil mendapatkan semua produk tanpa query filter
        test("it should return all products without filter", async () => {

            const response = await request(app)
                .get("/pub/products")

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("message", expect.any(String))
            expect(response.body).toHaveProperty("products", expect.any(Array))
            expect(response.body.products.length).toBe(10)

        })


        //berhasil mendapatkan produk dengan query filter
        test("it should return products with filter", async () => {

            const response = await request(app)
                .get("/pub/products")
                .query({ filter: 1 })

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("message", expect.any(String))
            expect(response.body).toHaveProperty("products", expect.any(Array))
            expect(response.body.products.length).toBeGreaterThan(0)

            response.body.products.forEach(el => {
                expect(el.CategoryId).toBe(1)
            })

        })


        //berhasil mendapatkan produk sesuai pagination
        test("it should return products with pagination", async () => {

            const response = await request(app)
                .get("/pub/products")
                .query({ page: 2 })

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("message", expect.any(String))
            expect(response.body).toHaveProperty("products", expect.any(Array))
            expect(response.body.products.length).toBe(10)

        })

    })

})


//public GET product detail
describe("GET /pub/products/:id", () => {

    describe("GET /pub/products/:id - Succeed", () => {

        //berhasil mendapatkan detail produk
        test("it should return product detail", async () => {

            const response = await request(app)
                .get("/pub/products/1")

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("message", expect.any(String))
            expect(response.body).toHaveProperty("product", expect.any(Object))
            expect(response.body.product).toHaveProperty("id", expect.any(Number))
            expect(response.body.product).toHaveProperty("name", expect.any(String))

        })

    })


    describe("GET /pub/products/:id - Failed", () => {

        //gagal karena id produk tidak ditemukan
        test("failed because product is not found", async () => {

            const response = await request(app)
                .get("/pub/products/99999")

            expect(response.status).toBe(404)
            expect(response.body).toHaveProperty("message", expect.any(String))

        })

    })

})