import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { healthRoutes } from './routes/health';
import { bookingRoutes } from './routes/bookings';

const port = Number(process.env.PORT ?? 4000);
const configuredOrigins = (process.env.FRONTEND_URL ?? 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const app = new Elysia()
  .use(
    cors({
      origin: configuredOrigins,
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept'],
    })
  )
  .onError(({ code, error, set }) => {
    if (code === 'VALIDATION') {
      set.status = 400;
      return { success: false, error: 'Invalid request payload.' };
    }
    if (code === 'NOT_FOUND') {
      set.status = 404;
      return { success: false, error: 'Endpoint not found.' };
    }
    console.error('[api] Unhandled error:', error);
    set.status = 500;
    return { success: false, error: 'Internal server error.' };
  })
  .get('/', () => ({
    status: 'ok',
    service: 'mirage-residences-api',
    endpoints: {
      health: 'GET /api/health',
      bookings: 'POST /api/bookings',
    },
  }))
  .use(healthRoutes)
  .use(bookingRoutes);

if (import.meta.main) {
  app.listen(port);
  console.log(`Mirage Residences API listening on http://localhost:${app.server?.port ?? port}`);
}

export type App = typeof app;
