const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const reqresApiKey = process.env.NEXT_PUBLIC_REQRES_API_KEY;

if (!apiBaseUrl) {
  throw new Error("Missing NEXT_PUBLIC_API_BASE_URL environment variable");
}

export const REQRES_API_BASE_URL = apiBaseUrl;

type ApiRequestOptions = Omit<RequestInit, "body" | "method"> & {
  body?: unknown;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function getReqresEndpoint(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${REQRES_API_BASE_URL}${normalizedPath}`;
}

async function request<TResponse>(
  path: string,
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
  options: ApiRequestOptions = {},
): Promise<TResponse> {
  const { body, headers, ...requestOptions } = options;

  const response = await fetch(getReqresEndpoint(path), {
    ...requestOptions,
    body: body === undefined ? undefined : JSON.stringify(body),
    headers: {
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      ...(reqresApiKey ? { "x-api-key": reqresApiKey } : {}),
      ...headers,
    },
    method,
  });

  const data = await parseJson(response);

  if (!response.ok) {
    throw new ApiError(getErrorMessage(data), response.status);
  }

  return data as TResponse;
}

async function parseJson(response: Response): Promise<unknown> {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError("ไม่สามารถอ่านข้อมูลจาก API ได้", response.status);
  }
}

function getErrorMessage(data: unknown) {
  if (
    data &&
    typeof data === "object" &&
    "error" in data &&
    typeof data.error === "string"
  ) {
    return data.error;
  }

  return "เกิดข้อผิดพลาดจาก API";
}

export const api = {
  delete: <TResponse>(path: string, options?: ApiRequestOptions) =>
    request<TResponse>(path, "DELETE", options),
  get: <TResponse>(path: string, options?: ApiRequestOptions) =>
    request<TResponse>(path, "GET", options),
  patch: <TResponse>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    request<TResponse>(path, "PATCH", { ...options, body }),
  post: <TResponse>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    request<TResponse>(path, "POST", { ...options, body }),
  put: <TResponse>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    request<TResponse>(path, "PUT", { ...options, body }),
};
