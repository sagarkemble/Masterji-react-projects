import type Jokes from "./Joke.type";

// Outer API response
export interface ApiResponse {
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
    data: Jokes[];
  };
}
