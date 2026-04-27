const mysql = require("mysql2");
const bcrypt = require("bcrypt");

// MySQL connection (temporary)
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "gepdc_sys",
});

async function createUser() {
  const username = "admin";
  const password = "123456";
  const role = "admin";

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql =
    "INSERT INTO users (username, password, role) VALUES (?, ?, ?)";

  db.query(sql, [username, hashedPassword, role], (err, result) => {
    if (err) {
      console.log("❌ Error:", err.message);
    } else {
      console.log("✅ User created successfully!");
    }

    db.end();
  });
}

createUser();