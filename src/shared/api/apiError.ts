export class ApiError extends Error {
  readonly status: number;
  readonly url: string;
  readonly code?: string;
  readonly details?: unknown;

  constructor(input: {
    message: string;
    status: number;
    url: string;
    code?: string;
    details?: unknown;
  }) {
    super(input.message);
    this.name = 'ApiError';
    this.status = input.status;
    this.url = input.url;
    this.code = input.code;
    this.details = input.details;
  }
}
