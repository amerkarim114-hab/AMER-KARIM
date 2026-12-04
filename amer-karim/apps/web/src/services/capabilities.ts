import { request } from './api';

export interface Health {
  status: string;
  db: 'ok' | 'down';
  mail: 'configured' | 'missing';
  ai: 'configured' | 'missing';
}

export async function getHealth() {
  return request<Health>('/api/health');
}
