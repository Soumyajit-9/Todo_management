const gethome = (req, res) => {
  console.log("Homepage controller is running");

  res.render("homepage", {
    title: "Home - To-Do Management",
    cssFile: undefined,
  });
};

module.exports = { gethome };
