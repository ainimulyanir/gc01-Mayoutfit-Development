const request = require('supertest');
const app = require('../app');
const { signToken } = require('../helpers/jwt');
const { sequelize } = require('../models/index');
const { hashPassword } = require('../helpers/bcrypt');

let access_token;
let staff_token;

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
    let products = require("../data/product.json")
    products.forEach(el => {
      delete el.id
      el.createdAt = el.updatedAt = new Date()
    })
    await sequelize.queryInterface.bulkInsert('Products', products, {})


    //pembuatan access token
    access_token = signToken({
    id: 1,
    email: "nadia.admin@mayoutfit.com",
    role: "admin"
    })

    //membuat token admin
    staff_token = signToken({
    id: 2,
    email: "staff@mayoutfit.com",
    role: "staff"
    });

  })

  afterAll(async () => {
    await sequelize.queryInterface.bulkDelete('Products', null, { restartIdentity: true, truncate: true, cascade: true })
    await sequelize.queryInterface.bulkDelete('Categories', null, { restartIdentity: true, truncate: true, cascade: true })
    await sequelize.queryInterface.bulkDelete('Users', null, { restartIdentity: true, truncate: true, cascade: true })
  })


//create POST
describe("POST /products", () => {

    //berhasil membuat entitas utama
    describe("POST /products - Succeed", () => {

        test("it should be return an object with property message and user data", async () => {
            
            const body = {
                name: "Cardigan Knit",
                description: "Berbahan Katun",
                price: 175000,
                stock: 10,
                CategoryId: 1
                }

            const response = await request(app)
            .post("/products")
            .set("Authorization", `Bearer ${access_token}`)
            .send(body)

            expect(response.status).toBe(201)
            expect(response.body).toHaveProperty("message", expect.any(String))
            expect(response.body).toHaveProperty("product", expect.any(Object))
            
        })
    })

    
    describe("POST /products - Failed", () => {

        //gagal menjalankan fitur karena belum login
        test("it should be return an error with property message", async () => {
            
            const body = {
                name: "Cardigan Knit",
                description: "Berbahan Katun",
                price: 175000,
                stock: 10,
                CategoryId: 1
                }

            const response = await request(app)
            .post("/products")
            .send(body)

            
            expect(response.status).toBe(401)
            expect(response.body).toHaveProperty("message", expect.any(String))
        })

        //gagal menjalankan fitur karena token tidak valid
        test("it should be return an error with property message", async () => {
            
            const body = {
                name: "Cardigan Knit",
                description: "Berbahan Katun",
                price: 175000,
                stock: 10,
                CategoryId: 1
                }

            const response = await request(app)
            .post("/products")
            .set("Authorization", `abcde`)
            .send(body)
            
            expect(response.status).toBe(401)
            expect(response.body).toHaveProperty("message", expect.any(String))
        })

        //gagal ketika request body tidak sesuai
        test("it should be return an object with property message and user data", async () => {
            
            const body = {
                name: "",
                description: "Berbahan Katun",
                price: 175000,
                stock: 10,
                CategoryId: 1
                }

            const response = await request(app)
            .post("/products")
            .set("Authorization", `Bearer ${access_token}`)
            .send(body)

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("message", expect.any(String))
        })

    })

})

//update PUT
describe("PUT /products", () => {

    //testing PUT berhasil
    describe("PUT /products - Succeed", () => {

        test("it should return success update product", async () => {

            const body = {
                name: "Cardigan Updated",
                description: "Berbahan Katun Premium",
                price: 200000,
                stock: 15,
                CategoryId: 1
            };

            const response = await request(app)
                .put("/products/1")
                .set("Authorization", `Bearer ${access_token}`)
                .send(body);

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("message", expect.any(String));
            expect(response.body).toHaveProperty("product", expect.any(Object));

        });

    });

    describe("PUT /products - Failed", () => {

        //testing PUT tanpa login
        test("failed because user is not logged in", async () => {

            const response = await request(app)
                .put("/products/1");

            expect(response.status).toBe(401);
            expect(response.body).toHaveProperty("message", expect.any(String));

        });

        //token tidak valid
        test("failed because token is invalid", async () => {

            const response = await request(app)
                .put("/products/1")
                .set("Authorization", "abcde");

            expect(response.status).toBe(401);
            expect(response.body).toHaveProperty("message", expect.any(String));

        });

        //id identity tidak ditemukan di db
        test("failed because product is not found", async () => {

            const body = {
                name: "Cardigan Updated",
                description: "Berbahan Katun Premium",
                price: 200000,
                stock: 15,
                CategoryId: 1
            };

            const response = await request(app)
                .put("/products/99999")
                .set("Authorization", `Bearer ${access_token}`)
                .send(body);

                console.log("STATUS:", response.status);
                console.log("BODY:", response.body);

            expect(response.status).toBe(404);
            expect(response.body).toHaveProperty("message", expect.any(String));

        });

        //staff mengelola identity yang bukan miliknya
        test("failed because staff is not the product owner", async () => {

            const body = {
                name: "Cardigan Updated",
                description: "Berbahan Katun Premium",
                price: 200000,
                stock: 15,
                CategoryId: 1
            };

            const response = await request(app)
                .put("/products/1")
                .set("Authorization", `Bearer ${staff_token}`)
                .send(body);

            expect(response.status).toBe(403);
            expect(response.body).toHaveProperty("message", expect.any(String));

        });

        //req body yang diberikan tidak sesuai
        test("failed because request body is invalid", async () => {

            const body = {
                name: "",
                description: "Berbahan Katun Premium",
                price: 200000,
                stock: 15,
                CategoryId: 1
            };

            const response = await request(app)
                .put("/products/1")
                .set("Authorization", `Bearer ${access_token}`)
                .send(body);

            expect(response.status).toBe(400);
            expect(response.body).toHaveProperty("message", expect.any(String));

        });



    });

});


//delete DELETE
describe("DELETE /products", () => {

    //berhasil
    describe("DELETE /products - Succeed", () => {

        test("it should return success delete product", async () => {

            const response = await request(app)
                .delete("/products/1")
                .set("Authorization", `Bearer ${access_token}`)

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("message", expect.any(String))

        })

    })

    describe("DELETE /products - Failed", () => {

        //gagal menjalankan fitur karena belum login
        test("failed because user is not logged in", async () => {

            const response = await request(app)
                .delete("/products/2")

            expect(response.status).toBe(401)
            expect(response.body).toHaveProperty("message", expect.any(String))

        })

        //gagal menjalankan fitur karena token tidak valid
        test("failed because token is invalid", async () => {

            const response = await request(app)
                .delete("/products/2")
                .set("Authorization", "abcde")

            expect(response.status).toBe(401)
            expect(response.body).toHaveProperty("message", expect.any(String))

        })

        //gagal karena id produk tidak ditemukan di database
        test("failed because product is not found", async () => {

            const response = await request(app)
                .delete("/products/99999")
                .set("Authorization", `Bearer ${access_token}`)

            expect(response.status).toBe(404)
            expect(response.body).toHaveProperty("message", expect.any(String))

        })

        //gagal karena staff menghapus produk yang bukan miliknya
        test("failed because staff is not the product owner", async () => {

            const response = await request(app)
                .delete("/products/2")
                .set("Authorization", `Bearer ${staff_token}`)

            expect(response.status).toBe(403)
            expect(response.body).toHaveProperty("message", expect.any(String))

        })

    })

})