import { Response } from "express";
import { AuthRequest } from "../types/express";
import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
} from "../services/record.service";

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const record = await createRecord(req.body, req.user!.userId);
    res.status(201).json(record);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getAll = async (req: AuthRequest, res: Response) => {
  try {
    const result = await getRecords(req.query, req.user!);

    res.status(200).json({
      count: result.total,
      page: result.page,
      totalPages: result.totalPages,
      data: result.records
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const record = await updateRecord(
      req.params.id as string,
      req.body,
      req.user!
    );
    res.status(200).json(record);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const remove = async (req: AuthRequest, res: Response) => {
  try {
    const result = await deleteRecord(req.params.id as string, req.user!);
    res.status(200).json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};