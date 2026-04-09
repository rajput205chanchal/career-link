import httpService from "./httpService";

export const createRole = async (data, token) => {
  try {
    const response = await httpService.post("/roles", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating role:", error);
    throw error;
  }
};

export const updateRole = async (id, data, token) => {
  try {
    const response = await httpService.put(`/roles/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating role:", error);
    throw error;
  }
};

export const listRoles = async (token) => {
  try {
    const response = await httpService.get("/roles", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error listing roles:", error);
    throw error;
  }
};

export const deleteRole = async (id, token) => {
  try {
    const response = await httpService.delete(`/roles/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting role:", error);
    throw error;
  }
};
