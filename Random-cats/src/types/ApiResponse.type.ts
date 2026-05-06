import type Cat from "./Cat.type";
// Outer API response
export default interface ApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: Cat;
}
