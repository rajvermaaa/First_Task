import express from "express";
import { rechargeWallet, updateWallet } from "../controllers/walletController";
// import { updateWallet } from "../controllers/walletController";
import { auth } from "../middleware/authMiddleware";


const router = express.Router();

router.post("/recharge",auth, rechargeWallet);

router.post("/update",auth, updateWallet);

export default router;
