import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/database";
import authRoutes from "./routes/authRoutes";
import walletRoutes from "./routes/walletRoutes";

dotenv.config({ path: ".env" });

const app = express();
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/wallet", walletRoutes);


const PORT = process.env.PORT || 4000;

sequelize.sync({ alter: true }) // auto create/update tables
  .then(() => {
    console.log("✅ Database connected & models synced");
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error("❌ DB connection error:", err));
