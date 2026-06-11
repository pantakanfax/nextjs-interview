// Raw user object returned by Reqres.
export type ReqresUser = {
  avatar: string;
  email: string;
  first_name: string;
  id: number;
  last_name: string;
};

export type ReqresSupport = {
  text: string;
  url: string;
};

export type PaginatedResponse<TData> = {
  data: TData[];
  page: number;
  per_page: number;
  support: ReqresSupport;
  total: number;
  total_pages: number;
};

export type SingleItemResponse<TData> = {
  data: TData;
  support: ReqresSupport;
};

export type ApiErrorResponse = {
  error: string;
};

export type UsersResponse = PaginatedResponse<ReqresUser>;

export type UserResponse = SingleItemResponse<ReqresUser>;

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
};

export type RegisterResponse = {
  id: number;
  token: string;
};

export type UserFormValues = {
  job: string;
  name: string;
};

export type UpdateUserRequest = UserFormValues;

export type UpdateUserResponse = {
  job: string;
  name: string;
  updatedAt: string;
};

// User shape used by UI components.
export type UserPreview = {
  email: string;
  id: string;
  initials: string;
  name: string;
  role: string;
};
