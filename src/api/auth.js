import axiosClient from "../libs/axiosClient";

export const loginUser = async (formData) => {
  return await axiosClient.post("auth/login", formData);
};
