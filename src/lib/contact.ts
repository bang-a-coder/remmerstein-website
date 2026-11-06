export type ContactMessage = {
  name: string;
  email: string;
  reason: string;
  message: string;
};

/**
 * Where messages are delivered. Empty until delivery is chosen at hosting time,
 * and the form tells visitors to email instead so nothing gets lost.
 */
const ENDPOINT = "";

export const contactIsConnected = ENDPOINT !== "";

export async function sendContactMessage(message: ContactMessage) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
  if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
}
