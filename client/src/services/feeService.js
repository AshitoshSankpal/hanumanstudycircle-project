import api from "./api";

export const createFeeRecord = (studentId, data) => api.post(`/fees/${studentId}/create`, data);
export const getFeeStatus = (studentId) => api.get(`/fees/${studentId}`);
export const payFee = (studentId, data) => api.post(`/fees/${studentId}/pay`, data);
export const getFeeReport = () => api.get("/fees/report/all");
export const downloadFeeReport = () => api.get("/fees/report/download", { responseType: "blob" });
export const deleteFee = (id) => api.delete(`/fees/${id}`);
