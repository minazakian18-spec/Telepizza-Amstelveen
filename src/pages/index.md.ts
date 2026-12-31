import { homeMd } from '../lib/markdown';
export const GET = () => new Response(homeMd());
