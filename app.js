import express from "express";
const app = express();
export default app;

app.use(express.json());

import employeesRouter from "#routes/employees";

app.route("/").get((req, res) => {
  res.status(200).send("Hello employees!");
});

app.use("/employees", employeesRouter);

// catch all error handler w status 500

app.use((err, req, res, next) => {
  res.status(500).send("Error");
});
