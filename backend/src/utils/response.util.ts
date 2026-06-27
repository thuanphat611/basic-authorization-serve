import type { ApiError, ApiResponse } from '@app-types/index.js';

import { HTTP_STATUS } from './constants.js';

interface SuccessResponseOptions<T> {
  code?: number;
  message: string;
  payload?: T;
}

interface FailResponseOptions {
  code?: number;
  message: string;
  errors?: ApiError[];
}

export const createSuccessResponse = <T>({
  code = HTTP_STATUS.OK,
  message,
  payload,
}: SuccessResponseOptions<T>) => {
  return {
    code,
    body: {
      success: true,
      message,
      payload,
    } satisfies ApiResponse<T>,
  };
};

export const createFailResponse = ({
  code = HTTP_STATUS.INTERNAL_SERVER_ERROR,
  message,
  errors,
}: FailResponseOptions) => {
  return {
    code,
    body: {
      success: false,
      message,
      errors,
    } satisfies ApiResponse,
  };
};
