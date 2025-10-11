const express = require("express")
const UserModel = require("../models/user");

const routes = express.Router()


//Creates user
routes.post("/user/signup", async (req, res) => {
    const userData = req.body;
    const newUserModel = new UserModel(userData);
    const newUser = await newUserModel.save();

    res.status(201).send({
        message: "User created successfully",
        user_id: newUser._id
    });
});


//User login
routes.post("/user/login", async (req, res) => {
    const loginData = req.body;
    const userEmail = await UserModel.findOne({ email: loginData.email, password: loginData.password });
    const userName = await UserModel.findOne({username: loginData.username, password: loginData.password });
    if (userEmail || userName) {
        res.send({
            message: "Login successful",
            user_id: userEmail ? userEmail._id : userName._id
        });
    } else {
        res.status(401).send({
            message: "Invalid email or password"
        });
    }
});


//Gets all users
routes.get("/user/list", async (req, res) => {
    const users = await UserModel.find();
    res.send({
        message: "User list retrieved successfully",
        data: users
    });
});

//Gets user by ID
module.exports = routes