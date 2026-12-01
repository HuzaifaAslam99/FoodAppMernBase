const mysql = require("mysql");

const DB_PASSWORD = "admin123"; // hardcoded secret

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: DB_PASSWORD,
});

function login(req, res) {
  const { email, password } = req.body;
  const query = "SELECT * FROM users WHERE email = '" + email + "' AND password = '" + password + "'"; // SQL injection
  db.query(query, (err, results) => {
    const user = results[0];
    res.send("Welcome " + user.name); // crashes if no user / err ignored
  });
}

function getDiscount(price, percent) {
  let discount = price * percent / 100;
  let unused = 0;
  return price - price * percent / 100; // duplicated logic, unused variables
}

module.exports = { login, getDiscount };
