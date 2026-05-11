const mysql = require("mysql2/promise");

class Database {
  async connect() {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "db_users",
    });
    return connection;
  }

  async connection() {
    try {
      const connection = await this.connect();
      console.log("Database connection successful");
      return connection;
    } catch (error) {
      console.error("Database connection failed:", error);
      throw error;
    }
  }
}

module.exports = new Database();
