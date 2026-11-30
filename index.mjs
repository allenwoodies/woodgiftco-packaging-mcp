#!/usr/bin/env node
/**
 * Wood Gift Co. — Custom Wooden Box & Packaging MCP Bridge (stdio -> https://woodgiftco.com/mcp)
 *
 * Allows any stdio-based MCP host (Claude Desktop, Cursor, Cline, custom procurement agents)
 * to query live wooden box structural constraints, compare finish/insert/logo cost tradeoffs,
 * and submit OEM RFQs directly to Wood Gift Co.'s factory database.
 *
 * Remote HTTP MCP endpoint (no install required for Streamable HTTP clients):
 *   https://woodgiftco.com/mcp
 * Interactive Web Configurator:
 *   https://woodgiftco.com/custom
 */

import readline from 'node:readline';

const ENDPOINT = process.env.WOODGIFTCO_MCP_URL || 'https://woodgiftco.com/mcp';

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }

  // Notifications without an id do not expect a JSON-RPC response
  if (req.id === undefined || req.id === null) {
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'accept': 'application/json',
      },
      body: JSON.stringify(req),
    });
    const data = await res.json();
    process.stdout.write(JSON.stringify(data) + '\n');
  } catch (err) {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: req.id,
        error: {
          code: -32603,
          message: `Failed to reach ${ENDPOINT}: ${err?.message || String(err)}`,
        },
      }) + '\n'
    );
  }
});
