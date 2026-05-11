const express = require("express");
const UserController = require("../controllers/UserController");

const router = express.Router();

router.get("/users", (req, res) => UserController.getUsers(req, res));
router.post("/users", (req, res) => UserController.createUser(req, res));
router.put("/users/:id", (req, res) => UserController.updateUser(req, res));
router.delete("/users/:id", (req, res) => UserController.deleteUser(req, res));

module.exports = router;
