const express = require("express")
const UserModel = require("../models/user");

const routes = express.Router()


routes.post("/signup", async (req, res) => {
    try {
        const user = new UserModel(req.body)
        await user.save()
        res.status(201).send(user)
    } catch (error) {
        res.status(400).send({ error: error.message })
    }
})

routes.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await UserModel.findOne({ email, password })
        if (!user) {
            return res.status(401).send({ error: "Invalid login credentials" })
        }
        res.send(user)
    } catch (error) {
        res.status(400).send({ error: error.message })
    }
})

routes.get("/user/", async (req, res) => {
    try {
        const users = await UserModel.find()
        res.send(users)
    } catch (error) {
        res.status(400).send({ error: error.message })
    }
})

//Gets user by ID
module.exports = routes