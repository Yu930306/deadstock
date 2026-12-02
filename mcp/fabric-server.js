'use strict';
/**
 * Fabric Library MCP server (stdio JSON-RPC).
 * Serves the same fabric entries the Deadstock app uses, so Kiro sessions
 * ground listing copy in verified fabric data instead of inventing it.
 *
 * Usage as MCP server:  node mcp/fabric-server.js   (stdio transport)
 * CLI lookup:            node mcp/fabric-server.js lookup-fabric "wool"
 *
 * Methods:
 *   - initialize / notifications/initialized / ping (protocol)
 *   - tools/list    -> [{ name: "lookup_fabric" }, { name: "list_fabrics" }]
 *   - tools/call    -> lookup_fabric {fabric} | list_fabrics {}
 */

const FABRICS = {
  wool: {
    key: 'wool', display: 'Wool', tier: 'wool', markup: 2.2,
    feel: ['warm', 'structured', 'matte'],
    story: 'Cut from a tightly woven wool that holds its shape and softens with wear.',
    care: 'Dry clean, or hand wash cold and dry flat.'
  },
  cashmere: {
    key: 'cashmere', display: 'Cashmere blend', tier: 'wool', markup: 2.2,
    feel: ['soft', 'light', 'warm'],
    story: 'A cashmere touch that reads quiet and expensive, never loud.',
    care: 'Hand wash cold, dry flat, fold — never hang.'
  },
  cotton: {
    key: 'cotton', display: 'Cotton', tier: 'cotton', markup: 1.9,
    feel: ['breathable', 'sturdy', 'everyday'],
    story: 'Honest cotton, garment-washed for a lived-in hand from day one.',
    care: 'Machine wash cold, hang dry.'
  },
  linen: {
    key: 'linen', display: 'Linen', tier: 'cotton', markup: 1.9,
    feel: ['airy', 'textured', 'cool'],
    story: 'Linen that wrinkles the way good linen should — it is the point, not a flaw.',
    care: 'Machine wash cold, hang dry, embrace the crease.'
  },
  leather: {
    key: 'leather', display: 'Leather', tier: 'leather', markup: 2.4,
    feel: ['smooth', 'structured', 'ages well'],
    story: 'Full-grain leather that will look better in five years than it does today.',
    care: 'Keep dry, condition twice a year, let it patina.'
  },
  acetate: {
    key: 'acetate', display: 'Wool-acetate blend', tier: 'wool', markup: 2.2,
    feel: ['smooth', 'fluid', 'refined'],
    story: 'Wool cut with acetate for drape — structured shoulders, fluid body.',
    care: 'Dry clean recommended.'
  },
  silk: {
    key: 'silk', display: 'Silk', tier: 'wool', markup: 2.2,
    feel: ['fluid', 'lustrous', 'light'],
    story: 'Silk with a dry hand — sheen you notice on second look, not first.',
    care: 'Dry clean only.'
  },
  denim: {
    key: 'denim', display: 'Denim', tier: 'cotton', markup: 1.9,
    feel: ['sturdy', 'fades beautifully', 'hard-wearing'],
    story: 'Rigid denim that breaks in to the wearer and only gets better.',
    care: 'Wash rarely, cold, inside out.'
  }
};

function lookupFabric(name) {
  if (!name) return null;
  const key = String(name).trim().toLowerCase();
  if (FABRICS[key]) return FABRICS[key];
  // match by display name or substring
  const hit = Object.values(FABRICS).find(
    (f) => f.display.toLowerCase() === key || f.display.toLowerCase().includes(key) || key.includes(f.key)
  );
  return hit || null;
}

function handleRequest(req) {
  const { id, method, params } = req || {};
  const result = (r) => ({ jsonrpc: '2.0', id: id === undefined ? null : id, result: r });
  const error = (code, message) => ({ jsonrpc: '2.0', id: id === undefined ? null : id, error: { code, message } });

  switch (method) {
    case 'initialize':
      return result({
        protocolVersion: (params && params.protocolVersion) || '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'fabric-library', version: '1.0.0' }
      });
    case 'notifications/initialized':
    case 'notifications/cancelled':
      return null; // notification, no response
    case 'ping':
      return result({});
    case 'tools/list':
      return result({
        tools: [
          {
            name: 'lookup_fabric',
            description: 'Look up a fabric by key or display name. Returns feel words, story sentence, care line, and markup tier, or null when unknown.',
            inputSchema: { type: 'object', properties: { fabric: { type: 'string' } }, required: ['fabric'] }
          },
          {
            name: 'list_fabrics',
            description: 'List all fabrics in the library.',
            inputSchema: { type: 'object', properties: {} }
          }
        ]
      });
    case 'tools/call': {
      const name = params && params.name;
      const args = (params && params.arguments) || {};
      if (name === 'lookup_fabric') {
        const entry = lookupFabric(args.fabric);
        return result({ content: [{ type: 'text', text: JSON.stringify(entry) }], isError: false });
      }
      if (name === 'list_fabrics') {
        return result({ content: [{ type: 'text', text: JSON.stringify(Object.values(FABRICS)) }], isError: false });
      }
      return error(-32602, 'Unknown tool: ' + name);
    }
    default:
      return error(-32601, 'Method not found: ' + method);
  }
}

// CLI mode: node mcp/fabric-server.js lookup-fabric "wool"
if (require.main === module && process.argv[2] === 'lookup-fabric') {
  const entry = lookupFabric(process.argv[3] || '');
  process.stdout.write(JSON.stringify(entry, null, 2) + '\n');
  process.exit(0);
}

// stdio JSON-RPC server mode
if (require.main === module) {
  let buffer = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    buffer += chunk;
    let idx;
    while ((idx = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, idx).trim();
      buffer = buffer.slice(idx + 1);
      if (!line) continue;
      let req;
      try { req = JSON.parse(line); } catch (e) { continue; }
      const res = handleRequest(req);
      if (res) process.stdout.write(JSON.stringify(res) + '\n');
    }
  });
}

module.exports = { FABRICS, lookupFabric, handleRequest };
