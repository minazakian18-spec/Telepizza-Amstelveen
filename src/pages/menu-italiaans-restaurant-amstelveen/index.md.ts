import { menuMd } from '../../lib/markdown';
export const GET = () => new Response(menuMd());
