const Mongoose = require('mongoose');
//Defines the schema for the User model
const userSchema = new Mongoose.Schema({
  "username": "String",
  "email": "String",
  "password": "String",      
  "created_at": "Date",
  "updated_at": "Date"
});

//Exports the User model
module.exports = Mongoose.model('User', userSchema);