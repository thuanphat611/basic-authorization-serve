export interface ApiResponse<T = undefined> {
  success: boolean;
  message: string;
  payload?: T;
  errors?: ApiError[];
}

export interface ApiError {
  field?: string;
  message: string;
}
