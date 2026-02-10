export interface User {
  email: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface Service {
  name: string;
}

export interface OTPResponse {
  service: string;
  otp: string;
  expiresIn: number;
}

export interface ServiceWithOTP extends Service {
  otp: string;
  timeRemaining: number;
}
