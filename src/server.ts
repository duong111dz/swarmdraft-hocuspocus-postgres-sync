import { Server } from '@hocuspocus/server';
import { PostgresPersistence } from './postgresExtension';
import { initDb } from './database';

const port = parseInt(process.env.PORT || '1234', 10);

export async function createServer() {
  await initDb();

  const server = new Server({
    port,
    extensions: [
      new PostgresPersistence(),
    ],
    async onAuthenticate(data) {
      const { token } = data;
      if (!token || token !== 'secret-token') {
        throw new Error('Unauthorized connection attempt');
      }
      return {
        user: {
          id: 'user-1',
          name: 'Collaborator',
        },
      };
    },
  });

  return server;
}

if (require.main === module) {
  createServer().then((server) => {
    server.listen();
    console.log(`Hocuspocus server running on port ${port}`);
  });
}
