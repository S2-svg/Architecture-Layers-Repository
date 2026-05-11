const Database = require("../config/db");

class UserModel {
  constructor() {
    this.db = Database;
  }

  async findAll() {
    const connection = await this.db.connection();
    try {
      const [rows] = await connection.execute("SELECT * FROM users");
      return rows;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    } finally {
      await connection.end();
    }
  }

  async create(data) {
    const connection = await this.db.connection();
    try {
      const [result] = await connection.execute(
        "INSERT INTO users (name, age) VALUES (?, ?)",
        [data.name, data.age],
      );
      return { id: result.insertId, ...data };
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    } finally {
      await connection.end();
    }
  }

  async update(id, data) {
    const connection = await this.db.connection();
    try {
      await connection.execute(
        "UPDATE users SET name = ?, age = ? WHERE id = ?",
        [data.name, data.age , id],
      );
      return { id, ...data };
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    } finally {
      await connection.end();
    }
  }

  async delete(id) {
    const connection = await this.db.connection();
    try {
      await connection.execute("DELETE FROM users WHERE id = ?", [id]);
      return { id };
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    } finally {
      await connection.end();
    }
  }
}

module.exports = new UserModel();
