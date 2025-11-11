const { Router } = require("express");
const userModel = require("../models/user.model");
const { isValidObjectId } = require("mongoose");
const {
  findAllUser,
  createUser,
  updateUser,
  deleteUser,
} = require("./user.service");

const usersRouter = Router();

usersRouter.get("/", async (req, res) => {
  const findAllUser = await userModel.find();
  res.json(findAllUser);
});

usersRouter.get("/:id", findAllUser);

usersRouter.post("/", createUser);

usersRouter.delete("/:id", deleteUser);

usersRouter.put("/:id", updateUser);

module.exports = usersRouter;
