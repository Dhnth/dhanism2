import { SOCIALS } from '../data/profile';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResult {
  status: 'success' | 'mailto';
  message: string;
}

function openMailtoFallback(payload: ContactPayload): void {
  const subject = encodeURIComponent(
    payload.subject || `Portfolio contact from ${payload.name}`,
  );
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
  );
  window.location.href = `mailto:${SOCIALS.email}?subject=${subject}&body=${body}`;
}

/**
 * Kirim pesan via Web3Forms. Kalau key kosong / request gagal,
 * fallback ke aplikasi email pengguna (perilaku lama).
 */
export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
  const key = import.meta.env.VITE_CONTACT_KEY?.trim();
  const endpoint =
    import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || 'https://api.web3forms.com/submit';

  if (!key) {
    openMailtoFallback(payload);
    return {
      status: 'mailto',
      message: 'Network error — opening your email app instead.',
    };
  }

  try {
    const formData = new FormData();
    formData.append('access_key', key);
    formData.append('name', payload.name);
    formData.append('email', payload.email);
    formData.append('subject', payload.subject);
    formData.append('message', payload.message);
    formData.append('botcheck', '');

    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) throw new Error(`Contact request failed: ${response.status}`);

    return { status: 'success', message: 'Message sent successfully!' };
  } catch {
    openMailtoFallback(payload);
    return {
      status: 'mailto',
      message: 'Network error — opening your email app instead.',
    };
  }
}
