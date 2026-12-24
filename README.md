# COSMIC MCP server

Public Clinical Tables searches need no credentials. To request a file URL, configure your own `COSMIC_EMAIL` and `COSMIC_PASSWORD` in the server environment. Do not commit account details.

## Local checks

Use Node.js 26 or later. Run `npm ci` and `npm test` to build the server and run offline tests over MCP stdio. Run `npm start` to start the server.
