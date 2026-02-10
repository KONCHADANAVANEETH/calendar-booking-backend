const User = require("../model/user.model");

async function createUser(data) {
  const { name, email } = data;

  if (!name || !email) {
    throw new Error("name and email are required");
  }

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error("Email already exists");
  }

  const user = await User.create({ name, email });
  return user;
}

async function getUserById(id) {
  const user = await User.findByPk(id);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
}

module.exports = {
  createUser,
  getUserById,
};
