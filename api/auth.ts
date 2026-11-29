import { apiRequest } from "@/api/api";
import type { LoginRequest, SignRequest, TokenResponse } from "@/types/auth";

const USE_MOCK = !process.env.NEXT_PUBLIC_API_URL;

const MOCK_TOKENS: TokenResponse = {
  access_token: "mock-access-token",
  refresh_token: "mock-refresh-token",
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function saveTokens({ access_token, refresh_token }: TokenResponse) {
  localStorage.setItem("accessToken", access_token);
  localStorage.setItem("refreshToken", refresh_token);
}

  export async function signup(body: SignRequest): Promise<void> {
  if (USE_MOCK) {
    await delay(500);
    saveTokens(MOCK_TOKENS);
    return;
  }

  const tokens = await apiRequest<TokenResponse>("/auth/register", {
    method: "POST",
    body,
    auth: false,
    errors: {
      400: "입력값을 확인해주세요",
      409: "이미 사용 중인 이름이에요",
    },
  });
  saveTokens(tokens);
}

export async function login(body: LoginRequest): Promise<void> {
  if (USE_MOCK) {
    await delay(500);
    saveTokens(MOCK_TOKENS);
    return;
  }

  const tokens = await apiRequest<TokenResponse>("/auth/login", {
    method: "POST",
    body,
    auth: false,
    errors: {
      400: "입력값을 확인해주세요",
      401: "이름 또는 비밀번호가 올바르지 않아요",
    },
  });
  saveTokens(tokens);
}