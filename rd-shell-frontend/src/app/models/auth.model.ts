export interface LoginRequest {
  username: string;
  password: string;
}

export interface User {
  user_id: number;
  username: string;
  role: string;
}

export interface LoginResponse {

  authenticated: boolean;
  message: string;

  user: {
    user_id: number;
    username: string;
    role: string;
  };

  accessToken: string;
  tokenType: string;
  expiresIn: number;

}