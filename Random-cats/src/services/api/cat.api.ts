import axios from "axios";
import type ApiResponse from "../../types/ApiResponse.type";
const BASE_URL = import.meta.env.VITE_BASE_URL;
export async function fetchCats() {
  try {
    const { data }: { data: ApiResponse } = await axios.get(`${BASE_URL}`);
    return data;
  } catch (error) {
    console.error("Error fetching quotes:", error);
    throw error;
  }
}
