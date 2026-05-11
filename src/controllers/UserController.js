const BaseController = require("./BaseController");
const UserService = require("../services/UserService");

class UserController extends BaseController {
  constructor() {
    super(new UserService());
  }

  async getUsers(req, res) {
    await this.handleResponse(res, this.service.getUser());
  }

  async createUser(req, res) {
    const data = req.body;
    await this.handleResponse(res, this.service.createUser(data));
  }

  async updateUser(req, res) {
    const { id } = req.params;
    const data = req.body;
    await this.handleResponse(res, this.service.updateUser(id, data));
  }

  async deleteUser(req, res) {
    const { id } = req.params;
    await this.handleResponse(res, this.service.deleteUser(id));
  }
}

module.exports = new UserController();
