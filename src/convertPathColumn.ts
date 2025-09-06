import sequelize from "./config/database";

async function convertPathColumn() {
  try {
    await sequelize.query(`
      CREATE EXTENSION IF NOT EXISTS ltree;
      ALTER TABLE users
      ALTER COLUMN path TYPE ltree USING path::ltree;
      ALTER TABLE users
      ALTER COLUMN path SET NOT NULL;
    `);
    console.log("Path column converted to ltree!");
  } catch (error) {
    console.error("Error converting path column:", error);
  } finally {
    await sequelize.close();
  }
}

convertPathColumn();
    