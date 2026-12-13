const filesystem = require("fs");
const path = require("path");

const filelocation = path.join(__dirname, "..", "data", "taskdata.json");

module.exports = class Task {
  constructor(tid, title, description, teamMembers, assignmentDate, completionDate = "") {
    this.id = tid;
    this.taskTitle = title;
    this.taskDescription = description;
    this.teamMembers = teamMembers;
    this.assignmentDate = assignmentDate;
    this.completionDate = completionDate;
  }

  // Save task data (with duplicate title check)
  savedata(callback) {
    filesystem.readFile(filelocation, "utf8", (err, fileContent) => {
      let taskdata = [];

      if (err && err.code !== "ENOENT") {
        console.error("Error reading file:", err);
        if (callback) callback(err);
        return;
      }

      try {
        if (!err && fileContent.trim() !== "") {
          taskdata = JSON.parse(fileContent);
        }

        // Duplicate task titles must not be allowed; log error in terminal
        const isDuplicate = taskdata.some(
          (item) =>
            item.taskTitle.trim().toLowerCase() ===
            this.taskTitle.trim().toLowerCase()
        );

        if (isDuplicate) {
          const dupError = new Error(
            `Duplicate task title "${this.taskTitle}" is not allowed.`
          );
          dupError.code = "DUPLICATE_TITLE";
          console.error(dupError.message);
          if (callback) callback(dupError);
          return;
        }

        taskdata.push(this);

        filesystem.writeFile(
          filelocation,
          JSON.stringify(taskdata, null, 2),
          (err) => {
            if (err) {
              console.error("Error writing file:", err);
              if (callback) callback(err);
              return;
            }

            console.log("Task saved successfully!");

            if (callback) callback(null);
          }
        );
      } catch (error) {
        console.error("Error processing data:", error);
        if (callback) callback(error);
      }
    });
  }

  // Fetch all tasks
  static fetchAll(callback) {
    filesystem.readFile(filelocation, "utf8", (err, fileContent) => {
      if (err) {
        return callback([]);
      }

      try {
        const taskdata = fileContent.trim() ? JSON.parse(fileContent) : [];
        callback(taskdata);
      } catch (error) {
        console.error("Error reading task data:", error);
        callback([]);
      }
    });
  }

  // Fetch all tasks for user
  static fetchData(callback) {
    this.fetchAll((tasks) => {
      callback(tasks);
    });
  }

  // Fetch single task by ID
  static getTaskById(tID, callback) {
    this.fetchAll((tasks) => {
      const singleTask = tasks.find((item) => item.id === tID);
      callback(null, singleTask);
    });
  }

  // Update task by ID (taskTitle and assignmentDate remain unchanged)
  static updateTaskById(tID, updatedData, callback) {
    filesystem.readFile(filelocation, "utf8", (err, fileContent) => {
      if (err) {
        return callback(err);
      }

      try {
        const taskdata = JSON.parse(fileContent);

        const taskIndex = taskdata.findIndex((item) => item.id === tID);

        if (taskIndex === -1) {
          return callback(null, false);
        }

        // Update only description, number of team members, and completion date
        taskdata[taskIndex].taskDescription = updatedData.taskDescription;
        taskdata[taskIndex].teamMembers = updatedData.teamMembers;
        taskdata[taskIndex].completionDate = updatedData.completionDate;

        filesystem.writeFile(
          filelocation,
          JSON.stringify(taskdata, null, 2),
          (err) => {
            if (err) {
              return callback(err);
            }

            console.log("Task updated successfully!");
            callback(null, true);
          }
        );
      } catch (error) {
        callback(error);
      }
    });
  }

  // Delete task by ID
  static deleteTaskById(tID, callback) {
    filesystem.readFile(filelocation, "utf8", (err, fileContent) => {
      if (err) {
        return callback(err);
      }

      try {
        const taskdata = JSON.parse(fileContent);

        const taskIndex = taskdata.findIndex((item) => item.id === tID);

        if (taskIndex === -1) {
          return callback(null, false);
        }

        taskdata.splice(taskIndex, 1);

        filesystem.writeFile(
          filelocation,
          JSON.stringify(taskdata, null, 2),
          (err) => {
            if (err) {
              return callback(err);
            }

            console.log("Task deleted successfully!");
            callback(null, true);
          }
        );
      } catch (error) {
        callback(error);
      }
    });
  }
};
