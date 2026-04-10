// @polaris/generated — edit with caution

export class ApiResponse<T = void> {
  readonly success: boolean;
  readonly data?: T;
  readonly message?: string;
  readonly timestamp: string;

  constructor(data?: T, message?: string) {
    this.success = true;
    this.data = data;
    this.message = message;
    this.timestamp = new Date().toISOString();
  }

  static ok<T>(data?: T, message?: string): ApiResponse<T> {
    return new ApiResponse<T>(data, message);
  }
}

export class ApiError {
  readonly success: boolean = false;
  readonly statusCode: number;
  readonly message: string;
  readonly errors?: string[];
  readonly timestamp: string;

  constructor(statusCode: number, message: string, errors?: string[]) {
    this.statusCode = statusCode;
    this.message = message;
    this.errors = errors;
    this.timestamp = new Date().toISOString();
  }
}
