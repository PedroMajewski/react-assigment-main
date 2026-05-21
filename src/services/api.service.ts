import { authService } from "./auth.service";

const BASE_URL = 'http://localhost:3000';

export const api = {
  get: async <T>(path: string): Promise<T> => {
    const response = await fetch(`${BASE_URL}${path}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
    });
    return response.json().catch((erro) => { throw new Error(erro) });
  },

  post: async <T>(path: string, body?: any): Promise<T> => {
    const response = await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    return response.json().catch((erro) => { throw new Error(erro) });
  },

  delete: async <T>(path: string): Promise<T> => {
    const response = await fetch(`${BASE_URL}${path}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
    });
    return response.json().catch((erro) => { throw new Error(erro) });
  },
};
