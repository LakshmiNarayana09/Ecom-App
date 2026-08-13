
import axiosInstance from "./axiosInstance";
import type { User } from "../types/user";

export const getUserById = async (
  id: number
): Promise<User> => {
  const response = await axiosInstance.get<User>(
    `/users/${id}`
  );

  return response.data;
};

export const getUsers = async (): Promise<User[]> => {
  const response = await axiosInstance.get<User[]>("/users");

  return response.data;
};

