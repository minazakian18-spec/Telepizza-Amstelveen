import { agentData } from '../lib/markdown';
export const GET = () => new Response(JSON.stringify(agentData()));
