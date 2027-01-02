import { endpoint, server, instructions, tools, versions } from '../../../lib/mcp';
export const GET = () => new Response(JSON.stringify({
  name: server.name, title: server.title, version: server.version, description: instructions, protocolVersion: versions[0],
  serverInfo: server, url: endpoint, transport: { type: 'streamable-http', endpoint }, remotes: [{ type: 'streamable-http', url: endpoint }],
  authentication: { required: false }, capabilities: { tools: {} }, tools,
}, null, 2));
