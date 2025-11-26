import ApiClient from "./ApiClient";

const AuthService = {
  login: async (data) => {
    const res = await ApiClient.post("/auth/login", data);
    localStorage.setItem("token", res.data.accessToken);
    localStorage.setItem("refreshToken", res.data.refreshToken);
    return res.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
  },

  register: (data) => ApiClient.post("/auth/register", data),
  verifyEmail: (codigo) => ApiClient.post(`/auth/verify-email?codigo=${codigo}`),
  resendOtp: (correo) => ApiClient.post(`/auth/resend-otp?correo=${correo}`),
  me: () => ApiClient.get("/auth/me"),
  resetPassword: (data) => ApiClient.post("/auth/reset-password", data),
};

export default AuthService;
