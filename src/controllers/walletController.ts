                  import { Request, Response } from "express";
import User from "../models/User";
import { AuthRequest } from "../middleware/authMiddleware";


 //Helper to calculate commission based on ancestor level

const calculateCommission = (level: number, amount: number): number => {
  if (level === 1) return amount * 0.5; 
  return amount * 0.2;                  
};


 //Recharge user wallet and distribute commissions to ancestors

export const rechargeWallet = async (req: AuthRequest, res: Response) => {
  try {
    const {amount } = req.body;
    const userId = req.user.id;

    if (typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    // Fetch user
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Add amount to user wallet safely
    await user.increment("wallet", { by: amount });

      // Refetch updated user
    const updatedUser = await User.findByPk(userId);

    // Fetch up to 5 ancestors using ltree
    const ancestors: User[] = await User.sequelize!.query(
      `
      SELECT * FROM users
      WHERE path @> :userPath
        AND id != :userId
      ORDER BY nlevel(path) DESC
      LIMIT 5
      `,
      {
        replacements: { userPath: user.path, userId: user.id },
        model: User,
        mapToModel: true,
      }
    );

    // Distribute commission
    let level = 1;
    for (const ancestor of ancestors) {
      const commission = calculateCommission(level, amount);
      await ancestor.increment("wallet", { by: commission });
      level++;
    }

    return res.status(200).json({
      message: "Recharge successful and commissions distributed",
      wallet: updatedUser?.wallet,
    });
  } catch (error) {
    console.error("rechargeWallet error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const updateWallet = async (req: AuthRequest, res: Response) => {
  try {
    const { amount } = req.body;
    const userId = req.user.id;

    if (typeof amount !== "number") { 
      return res.status(400).json({ message: "Amount is required" });
    }

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.increment("wallet", { by: amount });

    const updatedUser = await User.findByPk(userId);

    return res.status(200).json({
      message: "Wallet updated successfully",
      wallet: updatedUser?.wallet,
    });
  } catch (error) {
    console.error("updateWallet error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

