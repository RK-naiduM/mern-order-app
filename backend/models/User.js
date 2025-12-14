const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // unique email
  age: { type: Number, required: true },
  password: { type: String, required: true } // new field
});

module.exports = mongoose.model("User", userSchema);
