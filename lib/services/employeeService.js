import api from "../api";

export const employeeService = {
  list: (includeInactive = false) =>
    api.get(`/employees?includeInactive=${includeInactive}`),

  getById: (id) => api.get(`/employees/${id}`),

  create: (data) => api.post("/employees", data),

  update: (id, data) => api.put(`/employees/${id}`, data),

  delete: (id) => api.delete(`/employees/${id}`),

  uploadPhoto: (id, photoUri) => {
    const formData = new FormData();
    formData.append("photo", {
      uri: photoUri,
      type: "image/jpeg",
      name: "photo.jpg",
    });
    return api.post(`/employees/${id}/photo`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};
