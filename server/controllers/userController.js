
const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.createUser = async (req,res) => {
  const hash = await bcrypt.hash(req.body.password,10);
  const user = await User.create({...req.body, password:hash});
  res.status(201).json(user);
};

exports.getUsers = async (req,res) => {
  const page = Number(req.query.page)||1;
  const limit = Number(req.query.limit)||5;
  const skip = (page-1)*limit;
  const users = await User.find().skip(skip).limit(limit).select("-password");
  res.json(users);
};
