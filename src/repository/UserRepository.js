const UserModel = require("../models/UserModel");

class UserRepository {
  async getUser() {
    return await UserModel.findAll();
  }

  async createUser(data) {
    return await UserModel.create(data);
  }

  async updateUser(id, data) {
    return await UserModel.update(id, data);
  }

  async deleteUser(id) {
    return await UserModel.delete(id);
  }
}

module.exports = UserRepository;
