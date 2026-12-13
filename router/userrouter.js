const express = require("express");
const router = express.Router();

const userController = require("../controller/usercontroller");

router.get("/tasks", userController.getTasks);

router.get("/task-details/:task_id", userController.viewSingleTask);

module.exports = router;
