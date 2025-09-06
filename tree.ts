// async function convertPathColumn() {
//   await sequelize.query(`
//     CREATE EXTENSION IF NOT EXISTS ltree;
//     ALTER TABLE users
//     ALTER COLUMN path TYPE ltree USING path::ltree;
//     ALTER TABLE users
//     ALTER COLUMN path SET NOT NULL;
//   `);
//   console.log("Path column converted to ltree!");
// }

// convertPathColumn();
