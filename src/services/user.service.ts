import { User } from "../models/user.model";

export const getUsers = async () => {
  const users = await User.find().select("-password");
  return users;
};