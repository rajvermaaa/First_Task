import express from "express";
import { rechargeWallet, updateWallet } from "../controllers/walletController";
// import { updateWallet } from "../controllers/walletController";
import { protect } from "../middleware/authMiddleware";


const router = express.Router();

router.post("/recharge",protect, rechargeWallet);

router.post("/update",protect, updateWallet);

export default router;
