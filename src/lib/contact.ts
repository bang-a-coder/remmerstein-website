export type ContactMessage = {
  name: string;
  email: string;
  reason: string;
  message: string;
};

/** Saves the message on Cloudflare, then mails it to the estate's inbox. See `functions/api/contact.ts`. */
const ENDPOINT = "/api/contact";

export async function sendContactMessage(message: ContactMessage) {
  const response = await fetch(ENDPOINT, { method: "POST", body: new URLSearchParams(message) });
  if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
}
