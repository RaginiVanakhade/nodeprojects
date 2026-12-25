import axiosInstance from "./axiosInstance";

export const getCompany = async () => {
    const response = await axiosInstance.get("/content/company");
    return response.data;
};

export const updateCompany = async (data) => {
    const response = await axiosInstance.put("/content/company", data);
    return response.data;
};