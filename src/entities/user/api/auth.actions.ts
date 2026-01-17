'use server';

import { redirect } from 'next/navigation';
import { ENV } from '@/shared/config';
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from '@/shared/lib/cookies';
import type { User, AuthTokens, LoginCredentials, RegisterData } from '../model/types';

async function fetchWithAuth(url: string, options: RequestInit = {}): Promise<Response> {
  const accessToken = await getAccessToken();

  const response = await fetch(`${ENV.API_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      ...options.headers,
    },
  });

  if (response.status === 401) {
    // Try to refresh token
    const refreshToken = await getRefreshToken();
    if (refreshToken) {
      const refreshResponse = await fetch(`${ENV.API_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (refreshResponse.ok) {
        const tokens: AuthTokens = await refreshResponse.json();
        await setTokens(tokens.accessToken, tokens.refreshToken);

        // Retry original request
        return fetch(`${ENV.API_URL}${url}`, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${tokens.accessToken}`,
            ...options.headers,
          },
        });
      }
    }

    await clearTokens();
    redirect('/login');
  }

  return response;
}

export async function register(data: RegisterData): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${ENV.API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      return { success: false, error: error.message || 'Registration failed' };
    }

    return { success: true };
  } catch {
    return { success: false, error: 'Network error' };
  }
}

export async function login(
  credentials: LoginCredentials
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${ENV.API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      return { success: false, error: error.message || 'Invalid credentials' };
    }

    const tokens: AuthTokens = await response.json();
    await setTokens(tokens.accessToken, tokens.refreshToken);

    return { success: true };
  } catch {
    return { success: false, error: 'Network error' };
  }
}

export async function logout(): Promise<void> {
  try {
    await fetchWithAuth('/auth/logout', { method: 'POST' });
  } catch {
    // Ignore errors on logout
  } finally {
    await clearTokens();
  }
  redirect('/login');
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const accessToken = await getAccessToken();
    if (!accessToken) return null;

    const response = await fetchWithAuth('/auth/me');
    if (!response.ok) return null;

    return response.json();
  } catch {
    return null;
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const accessToken = await getAccessToken();
  return !!accessToken;
}
