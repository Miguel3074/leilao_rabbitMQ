TypeScript frontend + server for Leilões

Quick start

1. Install dependencies:

```powershell
npm install
```

2. Build and run:

```powershell
npm run build
npm start
```

Notes
- The TS server provides `/api/leiloes` (reads `MS_leilao.py` crudely) and `/api/lance` which publishes to RabbitMQ queue `lance_realizado` but does not sign the message.
- To have fully signed lances, keep using the Python `cliente.py` which generates `private_<id>.bin` and sends signed messages.
