export interface ApiResponse<T = undefined> {
  success: boolean;
  message: string;
  payload: T;
}
