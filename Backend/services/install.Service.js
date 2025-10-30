const connection = require("../config/db");
const fs = require("fs").promises;
const path = require("path");

async function install() {
  const queryfile = path.join(__dirname, "sql", "Db.sql");
  console.log("📄 Reading SQL file:", queryfile);

  let queries = [];
  let finalmessage = {};
  let templine = "";

  try {
    // ✅ Read SQL file
    const fileContent = await fs.readFile(queryfile, "utf-8");
    const linebyline = fileContent.split("\n");

    // ✅ Build queries line by line
    for (const line of linebyline) {
      if (line.trim().startsWith("--") || line.trim() === "") {
        continue; // Skip comments and empty lines
      }
      templine += line + " ";
      if (line.trim().endsWith(";")) {
        queries.push(templine.trim());
        templine = "";
      }
    }

    // ✅ Execute queries one by one
    for (const query of queries) {
      try {
        await connection.query(query);
        console.log("✅ Executed query:", query);
      } catch (err) {
        console.error("❌ Error executing query:");
        console.error("   Query:", query);
        console.error("   SQL Error:", err.sqlMessage || err.message);
        finalmessage.message = `Failed at query: ${query}`;
        finalmessage.sqlError = err.sqlMessage || err.message;
        finalmessage.status = 500;
        return finalmessage; // Stop execution
      }
    }

    // ✅ If all queries succeeded
    finalmessage.message = "All tables created successfully 🚀";
    finalmessage.status = 200;
    return finalmessage;

  } catch (err) {
    console.error("❌ Error reading SQL file:", err.message);
    return {
      message: "Failed to read SQL file",
      error: err.message,
      status: 500
    };
  }
}

module.exports = { install };