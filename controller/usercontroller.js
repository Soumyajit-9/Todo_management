const Task = require("../model/task");

// User: Show all tasks in card format
exports.getTasks = (req, res) => {
  Task.fetchAll((tasks) => {
    res.render("user/tasks", {
      title: "All Tasks",
      data: tasks,
    });
  });
};

// User: Show single task details
exports.viewSingleTask = (req, res) => {
  const tID = req.params.task_id;

  Task.getTaskById(tID, (err, task) => {
    if (!task) {
      return res.status(404).send("Task Not Found");
    }

    res.render("user/singleTask", {
      title: "Task Details",
      data: task,
    });
  });
};
