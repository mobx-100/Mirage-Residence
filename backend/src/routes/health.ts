import { Elysia } from 'elysia';
import { getSmtpConfigStatus } from '../services/email';

export const healthRoutes = new Elysia({ prefix: '/api' }).get('/health', () => {
  const smtp = getSmtpConfigStatus();
  return {
    status: 'ok',
    service: 'mirage-residences-api',
    timestamp: new Date().toISOString(),
    smtpConfigured: smtp.configured,
  };
});
