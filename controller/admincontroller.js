const crypto = require("crypto");
const Task = require("../model/task");

// Admin: Add Task Page
const getadmin = (req, res) => {
  res.render("admin/addtask", {
    title: "Add Task",
    errorMessage: null,
    formData: {},
  });
};

// Admin: Save Task
const postadmin = (req, res) => {
  const taskID = crypto.randomUUID();
  const taskTitle = (req.body.task_title || "").trim();
  const taskDescription = (req.body.task_description || "").trim();
  const teamMembers = (req.body.team_members || "").toString().trim();
  const assignmentDate = (req.body.assignment_date || "").trim();
  const completionDate = (req.body.completion_date || "").trim();

  // Validate mandatory fields
  if (!taskTitle || !taskDescription || !teamMembers || !assignmentDate) {
    console.error("Validation Error: All task fields are mandatory.");
    return res.status(400).render("admin/addtask", {
      title: "Add Task",
      errorMessage: "All fields are mandatory.",
      formData: { taskTitle, taskDescription, teamMembers, assignmentDate, completionDate },
    });
  }

  const parsedMembers = Number(teamMembers);
  if (!Number.isInteger(parsedMembers) || parsedMembers < 1) {
    console.error("Validation Error: Number of team members must be a positive integer.");
    return res.status(400).render("admin/addtask", {
      title: "Add Task",
      errorMessage: "Number of team members must be at least 1.",
      formData: { taskTitle, taskDescription, teamMembers, assignmentDate, completionDate },
    });
  }

  const taskdata = new Task(
    taskID,
    taskTitle,
    taskDescription,
    parsedMembers,
    assignmentDate,
    completionDate
  );

  taskdata.savedata((err) => {
    if (err) {
      if (err.code === "DUPLICATE_TITLE") {
        return res.redirect("/admin");
      }
      return res.status(500).send("Unable to save task");
    }

    res.redirect("/tasks");
  });
};

// Admin: Show Tasks in TABLE format
const gettasks = (req, res) => {
  Task.fetchAll((tasks) => {
    res.render("admin/tasks", {
      title: "Task List",
      data: tasks,
    });
  });
};

// Admin: Success Page
const submitadmin = (req, res) => {
  res.render("admin/success", {
    title: "Success Page",
  });
};

// Open Edit Task Form
const getEditTask = (req, res) => {
  const tID = req.params.task_id;

  Task.getTaskById(tID, (err, singleTask) => {
    if (err) {
      return res.status(500).send("Error fetching task");
    }

    if (!singleTask) {
      return res.status(404).send("Task Not Found");
    }

    res.render("admin/edittask", {
      title: "Edit Task",
      data: singleTask,
      errorMessage: null,
    });
  });
};

// Update Task (only description, team members, and completion date)
const postEditTask = (req, res) => {
  const tID = req.params.task_id;
  const taskDescription = (req.body.task_description || "").trim();
  const teamMembers = (req.body.team_members || "").toString().trim();
  const completionDate = (req.body.completion_date || "").trim();

  if (!taskDescription || !teamMembers || !completionDate) {
    console.error("Validation Error: Description, team members, and completion date are required.");
    return Task.getTaskById(tID, (err, singleTask) => {
      if (err || !singleTask) {
        return res.status(404).send("Task Not Found");
      }
      return res.status(400).render("admin/edittask", {
        title: "Edit Task",
        data: singleTask,
        errorMessage: "Description, team members, and completion date are mandatory.",
      });
    });
  }

  const parsedMembers = Number(teamMembers);
  if (!Number.isInteger(parsedMembers) || parsedMembers < 1) {
    console.error("Validation Error: Number of team members must be a positive integer.");
    return Task.getTaskById(tID, (err, singleTask) => {
      if (err || !singleTask) {
        return res.status(404).send("Task Not Found");
      }
      return res.status(400).render("admin/edittask", {
        title: "Edit Task",
        data: singleTask,
        errorMessage: "Number of team members must be at least 1.",
      });
    });
  }

  const updatedData = {
    taskDescription,
    teamMembers: parsedMembers,
    completionDate,
  };

  Task.updateTaskById(tID, updatedData, (err, result) => {
    if (err) {
      return res.status(500).send("Unable to update task");
    }

    if (!result) {
      return res.status(404).send("Task Not Found");
    }

    res.redirect("/tasks");
  });
};

// Delete Task
const deleteTask = (req, res) => {
  const tID = req.params.task_id;

  Task.deleteTaskById(tID, (err, result) => {
    if (err) {
      return res.status(500).send("Unable to delete task");
    }

    if (!result) {
      return res.status(404).send("Task Not Found");
    }

    res.redirect("/tasks");
  });
};

module.exports = {
  getadmin,
  postadmin,
  submitadmin,
  gettasks,
  getEditTask,
  postEditTask,
  deleteTask,
};
