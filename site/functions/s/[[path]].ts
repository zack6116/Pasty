interface Env {
  ASSETS: Fetcher;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { env, request } = context;

  // Serve the share.html page for all /s/* routes.
  // Note: requesting "/share.html" from ASSETS triggers Pages html_handling=auto,
  // which 308s extensioned URLs to their extensionless form (with empty body),
  // producing a dead redirect for clients. Fetching "/share" (extensionless)
  // returns 200 with the page content directly.
  const url = new URL(request.url);
  url.pathname = '/share';

  const response = await env.ASSETS.fetch(new Request(url.toString(), request));

  // Return with correct content type
  return new Response(response.body, {
    status: response.status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
};
