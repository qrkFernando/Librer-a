import ApiClient from "./ApiClient";

const AdminService = {
  getOtpLogs: () => ApiClient.get("/admin/otp-logs"), // ✅ sin paginación
};

export default AdminService;
