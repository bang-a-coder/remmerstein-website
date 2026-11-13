export type ContactMessage = {
  name: string;
  email: string;
  reason: string;
  message: string;
};

/** Mails the message to the estate's inbox. Runs on the client's Argeweb hosting, from `argeweb/contact.php`. */
const ENDPOINT = "https://landgoedremmerstein.nl/contact.php";

export async function sendContactMessage(message: ContactMessage) {
  // A plain form post, so the browser sends it straight away without a CORS preflight.
  const response = await fetch(ENDPOINT, { method: "POST", body: new URLSearchParams(message) });
  if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
}
