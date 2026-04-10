import { Response } from "express";
import { AuthRequest } from "../types/express";
import {
  getSummary,
  getCategoryTotals,
  getMonthlyTrends,
  getRecentActivity,
} from "../services/dashboard.service";

export const summary = async (req: AuthRequest, res: Response) => {
  try {
    const data = await getSummary(req.user!);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const category = async (req: AuthRequest, res: Response) => {
  try {
    const data = await getCategoryTotals(req.user!);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const trends = async (req: AuthRequest, res: Response) => {
  try {
    const data = await getMonthlyTrends(req.user!);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const recent = async (req: AuthRequest, res: Response) => {
  try {
    const data = await getRecentActivity(req.user!);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
