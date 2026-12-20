const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../models/index');
const { hashPassword } = require('../helpers/bcrypt');


beforeAll(async () => {
    const users = require("../data/user.json").map(el => {
        const { id, ...user } = el;

        return {
            ...user,
            password: hashPassword(user.password),
            createdAt: new Date(),
            updatedAt: new Date()
        };
    });

    await sequelize.getQueryInterface().bulkInsert("Users", users, {});
});

afterAll(async () => {
    await sequelize.queryInterface.bulkDelete('Products', null, { restartIdentity: true, truncate: true, cascade: true })
    await sequelize.queryInterface.bulkDelete('Categories', null, { restartIdentity: true, truncate: true, cascade: true })
    await sequelize.queryInterface.bulkDelete('Users', null, { restartIdentity: true, truncate: true, cascade: true })
})


//login
describe(" POST /login", () => {

    describe("POST Login - Succeed", () => {

        test("it should be return an object with property message and user data", async () => {
            const body = {
                    email: "nadia.admin@mayoutfit.com",
                    password: "password123",
                    }
            const response = await request(app)
            .post("/login")
            .send(body)

            console.log(response.status)
            console.log(response.body)

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("message", expect.any(String))
            expect(response.body).toHaveProperty("access_token", expect.any(String))
        })

        
    })

    describe("POST Login - Failed", () => {

        //email tidak diberikan/tidak diinput
        test("it should be return an error with property message", async () => {
            const body = {
                    email: "",
                    password: "password123"
                    }
            const response = await request(app)
            .post("/login")
            .send(body)

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("message", expect.any(String))
        })

        //password tidak diberikan/tidak diinput
        test("it should be return an error with property message", async () => {
            const body = {
                    email: "nadia.admin@mayoutfit.com",
                    password: ""
                    }
            const response = await request(app)
            .post("/login")
            .send(body)

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("message", expect.any(String))
        })

        //email diberikan invalid/tidak terdaftar
        test("it should be return an error with property message", async () => {
            const body = {
                    email: "nadia.adminmayoutfit.com",
                    password: "password123"
                    }
            const response = await request(app)
            .post("/login")
            .send(body)

            expect(response.status).toBe(401)
            expect(response.body).toHaveProperty("message", expect.any(String))
        })

        //password diberikan invalid/tidak terdaftar
        test("it should be return an error with property message", async () => {
            const body = {
                    email: "nadia.admin@mayoutfit.com",
                    password: "123"
                    }
            const response = await request(app)
            .post("/login")
            .send(body)

            expect(response.status).toBe(401)
            expect(response.body).toHaveProperty("message", expect.any(String))
        })
    })

})