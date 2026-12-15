const { verify } = require("jsonwebtoken")

function authentification(req, res, next) {
    
    if(!req.headers.authorization) {
        throw `error gak ada token`
    }

    let bearerToken =req.headers.authorization
    let token = bearerToken.split(" ")[1]

    let isVerify = verifyJWT(token)
    console.log(req.headers.authorization) 
    throw req.headers.authorization
}