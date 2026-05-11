const UserRepository = require("../repository/UserRepository");

class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async getUser() {
    return await this.userRepository.getUser();
  }

  async createUser(data) {
    return await this.userRepository.createUser(data);
  }

  async updateUser(id, data) {
    return await this.userRepository.updateUser(id, data);
  }

  async deleteUser(id) {
    return await this.userRepository.deleteUser(id);
  }
}

module.exports = UserService;
