import httpService from "./httpService";

export const createPermission = async (data, token) => {
  try {
    const response = await httpService.post("/permissions", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating permission:", error);
    throw error;
  }
};

export const updatePermission = async (id, data, token) => {
  try {
    const response = await httpService.put(`/permissions/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating permission:", error);
    throw error;
  }
};

export const listPermissions = async (token) => {
  try {
    const response = await httpService.get("/permissions", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error listing permissions:", error);
    throw error;
  }
};

export const deletePermission = async (id, token) => {
  try {
    const response = await httpService.delete(`/permissions/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting permission:", error);
    throw error;
  }
};