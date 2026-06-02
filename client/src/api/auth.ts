import type { RegisterFormData } from '../types';

export let register = async (data: RegisterFormData & { phone?: string }): Promise<void> => {
  let res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data)
  });
  let body = await res.json();
  if (!res.ok) throw new Error(body.message ?? 'Ошибка регистрации');
};

export let loginUser = async (login: string, password: string): Promise<void> => {
  let res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ login, password })
  });
  let body = await res.json();
  if (!res.ok) throw new Error(body.message ?? 'Неверный логин или пароль');
};

export let logoutUser = async (): Promise<void> => {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include'
  });
};