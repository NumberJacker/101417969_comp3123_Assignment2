const express = require("express")
const EmployeeModel = require("../models/employees");
const { route } = require("./employees");

const routes = express.Router()

routes.post("/employees", async (req, res) => {
    try {
        const employee = new EmployeeModel(req.body)
        await employee.save()
        res.status(201).send(employee)
    } catch (error) {
        res.status(400).send({ error: error.message })
    }
})

routes.get("/employees", async (req, res) => {
    try {
        const employees = await EmployeeModel.find({})
        res.send(employees)
    } catch (error) {
        res.status(500).send({ error: error.message })
    }
})

routes.get("/employees/:id", async (req, res) => {
    try {
        const employee = await EmployeeModel.findById(req.params.id)
        if (!employee) {
            return res.status(404).send({ error: "Employee not found" })
        }
        res.send(employee)
    } catch (error) {
        res.status(500).send({ error: error.message })
    }
})

routes.put("/employees/:id", async (req, res) => {
    try {
        const employee = await EmployeeModel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
        if (!employee) {
            return res.status(404).send({ error: "Employee not found" })
        }
        await employee.save()
        res.send(employee)
    } catch (error) {
        res.status(400).send({ error: error.message })
    }
})

routes.delete("/employees/:id", async (req, res) => {
    try {
        const employee = await EmployeeModel.findByIdAndDelete(req.params.id)
        if (!employee) {
            return res.status(404).send({ error: "Employee not found" })
        }
        res.send(employee)
    } catch (error) {
        res.status(500).send({ error: error.message })
    }
})

//Exports the routes
module.exports = routes