import type { ApiResponse } from '../types/index.ts';

import { HTTP_STATUS } from './constants.js';

interface ResponseOptions<T> {
  code?: number;
  message: string;
  payload?: T;
}

export const createSuccessResponse = <T>({
  code = HTTP_STATUS.OK,
  message,
  payload = undefined as T,
}: ResponseOptions<T>) => {
  return {
    code,
    body: {
      success: true,
      message,
      payload,
    } satisfies ApiResponse<T>,
  };
};

export const createFailResponse = <T = undefined>({
  code = HTTP_STATUS.INTERNAL_SERVER_ERROR,
  message,
  payload = undefined as T,
}: ResponseOptions<T>) => {
  return {
    code,
    body: {
      success: false,
      message,
      payload,
    } satisfies ApiResponse<T>,
  };
};
