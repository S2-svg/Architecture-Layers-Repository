const app = require("./app");

async function startServer() {
  try {
    app.listen(3000, () => {
      console.log("Server is running on port http://localhost:3000");
    });
  } catch (error) {
    console.error("Error starting server:", error);
  }
}

startServer();
