// The contact form posts here. Every message is saved in Cloudflare KV before anything else,
// then the client's Argeweb hosting mails it (argeweb/contact.php). If mailing fails, the visitor
// is told to email instead, and the saved copy is marked `mailed: false`.

type Env = { SUBMISSIONS: { put(key: string, value: string): Promise<void> } };

const MAILER = "https://landgoedremmerstein.nl/contact.php";

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  const fields = Object.fromEntries(
    [...(await request.formData())].map(([key, value]) => [key, String(value).slice(0, 10000)]),
  );
  // ISO time first, so the dashboard lists messages in order.
  const key = `${new Date().toISOString()} ${crypto.randomUUID().slice(0, 8)}`;
  const save = (mailed: boolean) => env.SUBMISSIONS.put(key, JSON.stringify({ ...fields, mailed })).catch(() => {});

  await save(false);
  const mailed = await fetch(MAILER, {
    method: "POST",
    headers: { Origin: "https://www.landgoedremmerstein.nl" },
    body: new URLSearchParams(fields),
  }).then((response) => response.ok, () => false);
  if (mailed) await save(true);

  return new Response(null, { status: mailed ? 204 : 502 });
}
