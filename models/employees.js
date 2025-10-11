const Mongoose = require('mongoose');
//Defines the schema for the Employee model
const employeeSchema = new Mongoose.Schema({
  "first_name": "String",
  "last_name": "String",
  "email": "String",
  "position": "String",
  "salary": "Number",
  "date_of_joining": "Date",
  "department": "String",
  "created_at": "Date",
  "updated_at": "Date"
});

//Exports the Employee model
module.exports = Mongoose.model('Employee', employeeSchema);