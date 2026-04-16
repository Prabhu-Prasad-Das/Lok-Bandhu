import { axiosInstance } from "../axios/axiosInstance";

// Get assigned issues for current admin
export const getAssignedIssues = async () => {
  try {
    const res = await axiosInstance.get("/admin/issues/");
    console.log("✅ Get assigned issues success:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Get assigned issues error:", error.response?.data || error.message);
    throw error;
  }
};

// Get admin dashboard stats
export const getAdminDashboard = async () => {
  try {
    const res = await axiosInstance.get("/admin/dashboard/");
    console.log("✅ Get dashboard success:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Get dashboard error:", error.response?.data || error.message);
    throw error;
  }
};

// Get all officials
export const getAllOfficials = async () => {
  try {
    const res = await axiosInstance.get("/admin/officials/");
    console.log("✅ Get all officials success:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Get all officials error:", error.response?.data || error.message);
    throw error;
  }
};

// Create new official
export const createOfficial = async (data) => {
  try {
    const res = await axiosInstance.post("/admin/officials/", data);
    console.log("✅ Create official success:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Create official error:", error.response?.data || error.message);
    throw error;
  }
};

// Update official
export const updateOfficial = async (id, data) => {
  try {
    const res = await axiosInstance.patch(`/admin/officials/${id}/`, data);
    console.log("✅ Update official success:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Update official error:", error.response?.data || error.message);
    throw error;
  }
};

// Delete official
export const deleteOfficial = async (id) => {
  try {
    const res = await axiosInstance.delete(`/admin/officials/${id}/`);
    console.log("✅ Delete official success:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Delete official error:", error.response?.data || error.message);
    throw error;
  }
};

// Get analytics data
export const getAnalyticsData = async () => {
  try {
    const res = await axiosInstance.get("/admin/analytics/");
    console.log("✅ Get analytics data success:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Get analytics data error:", error.response?.data || error.message);
    throw error;
  }
};

// Get departments with officials
export const getDepartmentsWithOfficials = async () => {
  try {
    console.log("Fetching departments with officials...");
    console.log("Token:", localStorage.getItem("token"));
    const res = await axiosInstance.get("/admin/departments/");
    console.log("✅ Get departments with officials success:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Get departments with officials error:", error.response?.data || error.message);
    console.error("Status:", error.response?.status);
    throw error;
  }
};
