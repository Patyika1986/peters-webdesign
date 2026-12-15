import worker from '../dist/server/index.js';

// Keep one shared request handler across Sites and Vercel hosting.
export default async function handler(req, res) {
  try {
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const url = new URL(req.url, `https://${host}`);
    const method = req.method || 'GET';
    const headers = new Headers();
    for (const [name, value] of Object.entries(req.headers)) {
      if (value !== undefined) headers.set(name, Array.isArray(value) ? value.join(', ') : value);
    }
    let body;
    if (method !== 'GET' && method !== 'HEAD') {
      const chunks = [];
      let length = 0;
      for await (const chunk of req) {
        length += chunk.length;
        if (length > 16384) { res.statusCode = 413; res.end('Request too large'); return; }
        chunks.push(chunk);
      }
      body = Buffer.concat(chunks);
    }
    const env = {...process.env};
    env.PUBLIC_SITE_ORIGIN = 'https://peters-digital-factory.de';
    // Index only the public production domain; keep Vercel previews out of search.
    env.PUBLIC_INDEXABLE = process.env.VERCEL_ENV === 'production' &&
      ['peters-digital-factory.de', 'www.peters-digital-factory.de'].includes(url.hostname) ? 'true' : 'false';
    env.PUBLIC_WEB_ANALYTICS = process.env.VERCEL_ENV === 'production' &&
      ['peters-digital-factory.de','www.peters-digital-factory.de'].includes(url.hostname) ? 'true' : 'false';
    const response = await worker.fetch(new Request(url, {method, headers, body}), env);
    res.statusCode = response.status;
    response.headers.forEach((value, name) => res.setHeader(name, value));
    res.end(method === 'HEAD' ? undefined : Buffer.from(await response.arrayBuffer()));
  } catch {
    res.statusCode = 500;
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    res.end('Die Seite konnte gerade nicht geladen werden. Bitte versuchen Sie es erneut.');
  }
}
