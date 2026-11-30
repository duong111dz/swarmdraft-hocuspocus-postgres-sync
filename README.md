# SwarmDraft Hocuspocus Backend

High-performance real-time collaboration server using Hocuspocus, Yjs, and PostgreSQL persistence designed for SwarmDraft.

## Features
- **Real-time Sync**: Multi-user and multi-agent Yjs state synchronization with zero keystroke loss.
- **PostgreSQL Persistence**: Document states automatically persisted and loaded from PostgreSQL.
- **Authentication Hook**: Secure WebSocket connections via token validation.
- **Robust Testing**: Comprehensive test suite covering persistence, sync, auth, and undo/redo operations.

## Installation
```bash
npm install
```

## Running the Server
```bash
npm start
```

## Running Tests
```bash
npm test
```