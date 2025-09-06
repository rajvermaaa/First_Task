import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import generateToken from "../utils/generateToken";

// REGISTER
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, referrerCode } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const referralCode = Math.random().toString(36).substring(2, 10); 

    let path = "";
    let referrerId: number | null = null;

    if (referrerCode) {
      const referrer = await User.findOne({ where: { referralCode: referrerCode } });
      if (!referrer) return res.status(400).json({ message: "Invalid referral code" });

      referrerId = referrer.id;
      path = `${referrer.path}.TEMP`; 
    }

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      referralCode,
      referrerId,
      path: "TEMP",
    });

    // update path with actual userId
    if (referrerId) {
      await newUser.update({ path: path.replace("TEMP", newUser.id.toString()) });
    } else {
      await newUser.update({ path: newUser.id.toString() });
    }

    res.status(201).json({
      id: newUser.id,
      email: newUser.email,
      referralCode: newUser.referralCode,
      token: generateToken(newUser.id),
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// LOGIN
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    res.json({
      id: user.id,
      email: user.email,
      referralCode: user.referralCode,
      token: generateToken(user.id),
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
