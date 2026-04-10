import mongoose from "mongoose";
import { Record } from "../models/record.model";

export const getSummary = async (user: any) => {
  const match: any = {};

  if (user.role !== "admin") {
    match.createdBy = new mongoose.Types.ObjectId(user.userId);
  }

  const result = await Record.aggregate([
    { $match: match },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" }
      }
    }
  ]);

  let income = 0;
  let expense = 0;

  result.forEach((item) => {
    if (item._id === "income") income = item.total;
    if (item._id === "expense") expense = item.total;
  });

  return {
    totalIncome: income,
    totalExpense: expense,
    netBalance: income - expense
  };
};

export const getCategoryTotals = async (user: any) => {
  const match: any = {};

  if (user.role !== "admin") {
    match.createdBy = new mongoose.Types.ObjectId(user.userId);
  }

  const result = await Record.aggregate([
    { $match: match },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    }
  ]);

  const formatted: any = {};

  result.forEach((item) => {
    formatted[item._id] = item.total;
  });

  return formatted;
};

export const getMonthlyTrends = async (user: any) => {
  const match: any = {};

  if (user.role !== "admin") {
    match.createdBy = new mongoose.Types.ObjectId(user.userId);
  }

  const result = await Record.aggregate([
    { $match: match },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
          type: "$type"
        },
        total: { $sum: "$amount" }
      }
    }
  ]);

  const map: any = {};

  result.forEach((item) => {
    const month = String(item._id.month).padStart(2, "0");
    const key = `${item._id.year}-${month}`;

    if (!map[key]) {
      map[key] = {
        month: key,
        income: 0,
        expense: 0
      };
    }

    if (item._id.type === "income") {
      map[key].income = item.total;
    } else {
      map[key].expense = item.total;
    }
  });

  return Object.values(map).sort((a: any, b: any) =>
    a.month.localeCompare(b.month)
  );
};

export const getRecentActivity = async (user: any) => {
  const match: any = {};

  if (user.role !== "admin") {
    match.createdBy = new mongoose.Types.ObjectId(user.userId);
  }

  const records = await Record.find(match)
    .sort({ createdAt: -1 })
    .limit(5)
    .select("-__v");

  return records;
};