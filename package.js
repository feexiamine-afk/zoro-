
  "name": "whatsapp-bot",
  "version": "1.0.0",
  "description": "WhatsApp bot (Baileys) with pairing-code login",
  "type": "module",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js",
    "login": "set LOGIN_MODE=true&& node server.js"
  },
  "engines": {
    "node": ">=20"
  },
  "dependencies": {
    "@whiskeysockets/baileys": "^6.7.16",
    "chalk": "^5.4.1",
    "delay": "^6.0.0",
    "fs-extra": "^11.3.0",
    "pino": "^9.6.0"
  }
}
