const express = require("express");

const {
  getadmin,
  postadmin,
  submitadmin,
  gettasks,
  getEditTask,
  postEditTask,
  deleteTask,
} = require("../controller/admincontroller");

const adminrouter = express.Router();

adminrouter.get("/admin", getadmin);
adminrouter.post("/formdata", postadmin);
adminrouter.get("/success", submitadmin);

// Open Edit Form
adminrouter.get("/admin/edit-task/:task_id", getEditTask);

// Submit Updated Task
adminrouter.post("/admin/update-task/:task_id", postEditTask);

// Admin task table
adminrouter.get("/tasks", gettasks);

// Delete Task
adminrouter.post("/admin/delete-task/:task_id", deleteTask);

module.exports = adminrouter;
