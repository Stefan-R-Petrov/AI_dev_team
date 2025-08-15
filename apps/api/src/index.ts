import Fastify from 'fastify';

const app = Fastify();

// root info route
app.get('/', async () => ({
  ok: true,
  service: 'AI Dev Team API',
  endpoints: ['/', '/health'],
}));

// health check
app.get('/health', async () => ({ ok: true }));

// nicer 404
app.setNotFoundHandler((req, reply) => {
  reply.code(404).send({ error: 'Not Found', try: ['/', '/health'] });
});

app
  .listen({ port: 3001, host: '0.0.0.0' })
  .then(() => console.log('API on http://localhost:3001'))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });