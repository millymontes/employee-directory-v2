import express from "express";

let router = express.Router();
export default router;

import employees, {
  addEmployee,
  employeeId,
  randomEmployee,
} from "#db/employees";

router
  .route("/")
  .get((req, res) => {
    res.send(employees);
  })
  .post((req, res) => {
    if (!req.body) return res.status(400).send("Request body required.");
    let { name } = req.body;
    if (!name) return res.status(400).send("Name required.");

    let employee = addEmployee(name);

    res.status(201).send(employee);
  });

router.route("/random").get((req, res) => {
  let employee = randomEmployee();
  res.send(employee);
});

router.route("/:id").get((req, res) => {
  let { id } = req.params;
  let employee = employeeId(+id);

  if (!employee) {
    return res.status(404).send("Employee not found.");
  }
  res.send(employee);
});
