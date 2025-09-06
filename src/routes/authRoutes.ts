import express from "express";
import { register, login } from "../controllers/authController";
import { protect, AuthRequest } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);


router.get("/me", protect, (req: AuthRequest, res) => {
  res.json({ message: "Authenticated user", user: req.user });
});

export default router;
