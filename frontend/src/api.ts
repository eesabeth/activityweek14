import type { Task, TaskPayload } from './types';

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api').replace(/\/$/, '');
const TASKS_URL = `${API_BASE_URL}/tasks`;

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, { ...init, headers: { 'Content-Type': 'application/json', ...init?.headers } });
  } catch {
    throw new Error('Tidak dapat terhubung ke backend. Pastikan server berjalan di http://localhost:3000.');
  }
  if (!response.ok) {
    let message = `Permintaan gagal (${response.status} ${response.statusText}).`;
    try {
      const text = await response.text();
      if (text) {
        try {
          const body: unknown = JSON.parse(text);
          if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') message = body.error;
          else message = text;
        } catch { message = text; }
      }
    } catch { /* Keep HTTP status message. */ }
    throw new Error(message);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const taskApi = {
  list: () => request<Task[]>(TASKS_URL),
  create: (payload: TaskPayload) => request<Task>(TASKS_URL, { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: number, payload: TaskPayload) => request<Task>(`${TASKS_URL}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id: number) => request<void>(`${TASKS_URL}/${id}`, { method: 'DELETE' }),
};
