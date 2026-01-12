import { API_ENDPOINTS } from "../services/apiEndpoints";

export const deleteFileAPI = async (fileKey: string): Promise<boolean> => {
  try {
    const response = await fetch(`${API_ENDPOINTS.DELETE_FILE}?key=${encodeURIComponent(fileKey)}`, {
      method: "DELETE",
    });
    return response.ok;
  } catch (error) {
    console.error("Error deleting file:", error);
    return false;
  }
};
