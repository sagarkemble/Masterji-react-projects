import type Quote from "./Qoute";

// API response
export default interface ApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    page: number;
    limit: number;
    totalPages: number;
    previousPage: boolean;
    nextPage: boolean;
    totalItems: number;
    currentPageItems: number;
    data: Quote[];
  };
}
