const express = require("express");
const path = require("path");
const homerouter = require("./router/homerouter.js");
const adminrouter = require("./router/adminrouter.js");
const userrouter = require("./router/userrouter");

const PORT = 9000;
const server = express();

// Middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());

server.set("view engine", "ejs");
server.set("views", "view");

server.use(express.static(path.join(__dirname, "public")));

server.use(homerouter);
server.use(adminrouter);
server.use("/user", userrouter);

server.use((req, res) => {
  res.status(404).render("pagenotfound", {
    title: "Page Not Found",
  });
});

server.listen(PORT, () => {
  console.log(`server running at: http://localhost:${PORT}`);
});
