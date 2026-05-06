import axios from "axios";
import type { ApiResponse } from "../../types/ApiResponse.type";
const BASE_URL = import.meta.env.VITE_BASE_URL;
export async function fetchVideos(page: number, limit: number) {
  try {
    const { data }: { data: ApiResponse } = await axios.get(
      `${BASE_URL}?page=${page}&limit=${limit}`,
    );
    return data;
  } catch (error) {
    console.error("Error fetching videos:", error);
    throw error;
  }
}
