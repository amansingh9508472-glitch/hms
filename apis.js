// api.js

const BASE_URL = "https://hospital-mangement-system-app.onrender.com/api/v1";

// ================= AUTH =================
export const auth = {
  SIGNUP_API: `${BASE_URL}/user/register`,
  LOGIN_API: `${BASE_URL}/user/login`,
  USER_API: `${BASE_URL}/user/user-details`,
  SEND_OTP_API: `${BASE_URL}/user/send-otp`,
  RESEND_OTP_API: `${BASE_URL}/user/resend-otp`,
  FORGOT_PASSWORD_API: `${BASE_URL}/user/forgot-password`,
};

// ================= MESSAGE =================
export const msg = {
  SEND_MSG_API: `${BASE_URL}/message/send`,
  DELETE_MSG_API: `${BASE_URL}/message/delete-message`,
};

// ================= APPOINTMENT =================
export const appoint = {
  CREATE_APPOINTMENT_API: `${BASE_URL}/appointment/create`,   // ✅ FIXED
  GET_APPOINTMENT_API: `${BASE_URL}/appointment/get-appointment`,
  USER_APPOINTMENT_API: `${BASE_URL}/appointment/your-appointment`,
};

// ================= ADMIN =================
export const admin = {
  GET_ALL_APPOINTMENT_API: `${BASE_URL}/admin/get/appointment`,
  GET_ALL_MSG_API: `${BASE_URL}/admin/get-all-msg`,
  ADD_DOCTORS_API: `${BASE_URL}/admin/register/doctor`,
  GET_ALL_DOCTORS: `${BASE_URL}/admin/get/doctors`,

  // ✅ FIXED dynamic routes
  GET_SINGLE_DOCTOR_DATA: (id) =>
    `${BASE_URL}/admin/doctors/read-more/${id}`,

  UPDATE_DOCTOR_API: (id) =>
    `${BASE_URL}/admin/doctors/update/${id}`,
};