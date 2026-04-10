import { Request, Response } from "express";
import { User } from "../models/user.model";
import { getUsers } from "../services/user.service";

export const toggleUserStatus = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      throw new Error("User not found");
    }

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};


export const updateRole = async (req: Request, res: Response) => {
  try {
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    );

    res.status(200).json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};


export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await getUsers();
    res.status(200).json({
      count: users.length,
      data: users
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};