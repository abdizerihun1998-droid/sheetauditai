import { onRequestPost } from '../functions/api/verify.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/verify' && request.method === 'POST') {
      return onRequestPost({ request, env });
    }
    return env.ASSETS.fetch(request);
  }
};