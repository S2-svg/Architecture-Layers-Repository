class BaseController {
  constructor(service) {
    this.service = service;
  }

  async handleResponse(res, promise) {
    try {
      const data = await promise;
      res.status(200).json({ success: true, data });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = BaseController;
