import ApiClient from "/src/services/ApiClient.js";

const CategoryService = {
  list: () => ApiClient.get("/admin/categorias"),

  create: (formData) =>
    ApiClient.post("/admin/categorias/crear", formData), // ✅ sin headers

  update: (id, formData) =>
    ApiClient.put(`/admin/categorias/${id}`, formData), // ✅ sin headers

  delete: (id) => ApiClient.delete(`/admin/categorias/${id}`),
};

export default CategoryService;
