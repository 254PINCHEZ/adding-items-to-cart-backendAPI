import { serve } from '@hono/node-server';
import { Hono, type Context } from 'hono';
import initDatabaseConnection from './db/config.js';
import { logger } from 'hono/logger';
import { prometheus } from '@hono/prometheus';
// import { limiter } from './middleware/rateLimiter.ts';
import { cors } from 'hono/cors';

// Import modular routes with .ts extensions
import productRoutes from './product/product.route.js';
import cartRoutes from './cart/cart.route.js';

// Initialize Prometheus metrics
const { printMetrics, registerMetrics } = prometheus();

// Initialize Hono app
const app = new Hono();

//  🧩 Middleware

// Logger middleware
app.use(logger());

// CORS middleware
app.use('*', cors());

// Prometheus metrics middleware
app.use('*', registerMetrics);
app.get('/metrics', printMetrics);

// Rate limiter middleware
// app.use(limiter);

//  🚀 Root Endpoint
app.get('/', (c) => {
  return c.json({
    message: '🍰 Dessert Shop Cart API is running!',
    status: 'running',
    docs: '/api/products, /api/cart',
  });
});

//  🧭 Mount API Routes
app.route('/api', productRoutes);
app.route('/api', cartRoutes);

//  ⚠️ 404 Handler
app.notFound((c: Context) => {
  return c.json(
    {
      success: false,
      message: 'Route not found',
      path: c.req.path,
    },
    404
  );
});

//  🗄️ Server + DB Connection
const port = Number(process.env.PORT) || 8080;

initDatabaseConnection()
  .then(() => {
    serve(
      {
        fetch: app.fetch,
        port,
      },
      (info) => {
        console.log(`🚀 Dessert Shop API running at: http://localhost:${info.port}`);
      }
    );
  })
  .catch((error) => {
    console.error('❌ Failed to initialize database connection:', error);
  });
