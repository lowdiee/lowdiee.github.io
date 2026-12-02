// middleware.ts — puts the whole site (pages + /api) behind a password.
// The password is NOT stored here: set SITE_PASSWORD in Vercel → Settings → Environment Variables.
// If SITE_PASSWORD is not set, the site stays open (so you can never lock yourself out by accident).

export const config = { matcher: '/:path*' };

// Same as next() from @vercel/functions: lets the request continue to the page / API.
const pass = () => new Response(null, { headers: { 'x-middleware-next': '1' } });

export default function middleware(request: Request) {
  const PASSWORD = process.env.SITE_PASSWORD;
  if (!PASSWORD) return pass();

  const auth = request.headers.get('authorization') || '';
  const [scheme, encoded] = auth.split(' ');
  if (scheme === 'Basic' && encoded) {
    try {
      const decoded = atob(encoded);                       // "login:password"
      const given = decoded.slice(decoded.indexOf(':') + 1);
      if (given === PASSWORD) return pass();               // any login works, only the password matters
    } catch {}
  }

  return new Response('Password required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="lowdiee", charset="UTF-8"', 'Cache-Control': 'no-store' }
  });
}
