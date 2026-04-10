import mongoose from "mongoose";
import { Record } from "../models/record.model";

export const createRecord = async (data: any, userId: string) => {
  const record = await Record.create({
    ...data,
    createdBy: userId
  });

  return record;
};

export const getRecords = async (query: any, user: any) => {
  const filter: any = {};

  if (user.role !== "admin") {
    filter.createdBy = new mongoose.Types.ObjectId(user.userId);
  }

  if (query.type) {
    filter.type = query.type;
  }

  if (query.category) {
    filter.category = query.category;
  }

  if (query.startDate && query.endDate) {
    filter.date = {
      $gte: new Date(query.startDate),
      $lte: new Date(query.endDate)
    };
  }

  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  const [records, total] = await Promise.all([
    Record.find(filter)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit),
    Record.countDocuments(filter)
  ]);

  return {
    records,
    total,
    page,
    totalPages: Math.ceil(total / limit)
  };
};

export const updateRecord = async (
  id: string,
  data: any,
  user: any
) => {
  const record = await Record.findById(id);

  if (!record) {
    throw new Error("Record not found");
  }

  if (
    user.role !== "admin" &&
    record.createdBy.toString() !== user.userId
  ) {
    throw new Error("Forbidden");
  }

  Object.assign(record, data);

  await record.save();

  return record;
};

export const deleteRecord = async (
  id: string,
  user: any
) => {
  const record = await Record.findById(id);

  if (!record) {
    throw new Error("Record not found");
  }

  if (
    user.role !== "admin" &&
    record.createdBy.toString() !== user.userId
  ) {
    throw new Error("Forbidden");
  }

  await record.deleteOne();

  return { message: "Record deleted" };
};