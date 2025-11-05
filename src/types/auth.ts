export type User = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
};

export type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error?: string | null;
};