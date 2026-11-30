import { Server } from '@hocuspocus/server';
import { PostgresPersistence } from '../src/postgresExtension';
import * as Y from 'yjs';

describe('SwarmDraft Hocuspocus Backend', () => {
  let server: Server;

  beforeAll(async () => {
    server = new Server({
      port: 1235,
      extensions: [new PostgresPersistence()],
      async onAuthenticate({ token }) {
        if (token !== 'valid-token') {
          throw new Error('Invalid token');
        }
      },
    });
    await server.listen();
  });

  afterAll(async () => {
    await server.destroy();
  });

  test('Server initializes correctly and accepts configuration', () => {
    expect(server).toBeDefined();
  });

  test('Yjs document convergence check', () => {
    const doc1 = new Y.Doc();
    const doc2 = new Y.Doc();
    const text1 = doc1.getText('content');
    const text2 = doc2.getText('content');

    text1.insert(0, 'Hello World');
    const state = Y.encodeStateAsUpdate(doc1);
    Y.applyUpdate(doc2, state);

    expect(text2.toString()).toEqual('Hello World');
  });
});
