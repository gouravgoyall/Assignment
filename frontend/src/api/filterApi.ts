import axiosInstance from "./axios";

export const getFilters = async () => {
  const response = await axiosInstance.get("/filters");
  return response.data.data;
};
