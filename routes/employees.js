const express = require("express")
const EmployeeModel = require("../models/employees");

const routes = express.Router()

//Creates employee
routes.post("/emp/employees", async (req, res) => {
    const employeeData = req.body;
    const newEmployeeModel = new EmployeeModel(employeeData);
    const newEmployee = await newEmployeeModel.save();

    res.status(201).send({
        message: "Employee created successfully",
        employee_id: newEmployee._id
    });
});

//Gets all employees
routes.get("/emp/employees", async (req, res) => {
    const employees = await EmployeeModel.find({});
    res.send({
        message: "Employee list retrieved successfully",
        data: employees
    });
});

//Gets employee by ID
routes.get("/emp/employees/:eid", async (req, res) => {
    const empId = req.params.eid;
    const employee = await EmployeeModel.findById(empId);
    if (!employee) {
        return res.status(404).send({
            message: "Employee not found"
        });
    }
    res.status(200).send({
        message: "Employee retrieved successfully",
        data: employee
    });
});

//Updates employee by ID
routes.put("/emp/employees/:eid", async (req, res) => {
    const empId = req.params.eid;
    const updateData = req.body;

    const updatedEmployee = await EmployeeModel.findByIdAndUpdate(empId, updateData, { new: true });
    if (!updatedEmployee) {
        return res.status(404).send({
            message: "Employee not found"
        });
    }
    res.status(200).send({
        message: "Employee updated successfully",
        data: updatedEmployee
    });
});


//Deletes employee by ID
routes.delete("/emp/employees/:eid", async (req, res) => {
    const empId = req.params.eid;
    const deletedEmployee = await EmployeeModel.findByIdAndDelete(empId);
    if (!deletedEmployee) {
        return res.status(404).send({
            message: "Employee not found"
        });
    }
    res.status(200).send({
        message: "Employee deleted successfully",
        data: deletedEmployee
    });
});

//Exports the routes
module.exports = routes