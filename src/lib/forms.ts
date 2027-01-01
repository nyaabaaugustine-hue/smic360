// Shared form submission helper.
// Static export hosting (Vercel) cannot run PHP, so forms post to FormSubmit's
// AJAX endpoint. Each form key routes to the same inbox as the old PHP handler.
//
// Note: FormSubmit sends a one-time activation email to each recipient address
// on the first submission. Submissions are held and delivered after activation.

export type FormResult = { ok: boolean; error?: string };

const ROUTES: Record<string, { to: string; cc?: string; label: string }> = {
  contact: { to: 'info@smic360.com', cc: 'christie@smic360.com', label: 'Contact enquiry' },
  booking: { to: 'christie@smic360.com', cc: 'info@smic360.com', label: 'Consultation request' },
  homestay: { to: 'christie@smic360.com', cc: 'info@smic360.com', label: "Christie's Homestay request" },
  newsletter_footer: { to: 'info@smic360.com', label: 'Newsletter signup (footer)' },
  newsletter_blog: { to: 'info@smic360.com', label: 'Newsletter signup (blog)' },
  business_register: { to: 'info@smic360.com', cc: 'christie@smic360.com', label: 'Business portal registration' },
  business_forgot: { to: 'info@smic360.com', label: 'Business portal password reset' },
  whatsapp_lead: { to: 'christie@smic360.com', cc: 'info@smic360.com', label: 'WhatsApp lead' },
  notify: { to: 'info@smic360.com', label: 'Coming soon notify list' },
  consultation: { to: 'christie@smic360.com', cc: 'info@smic360.com', label: 'Consultation enquiry' },
};

export async function submitForm(
  formKey: string,
  data: FormData | Record<string, unknown>
): Promise<FormResult> {
  const route = ROUTES[formKey] ?? ROUTES.contact;
  const payload: Record<string, string> = {};
  let honeypot = '';

  const add = (key: string, value: unknown) => {
    if (value == null) return;
    if (key === '_gotcha') {
      honeypot = String(value);
      return;
    }
    if (key === '_form' || key === '_subject') return;
    payload[key] = String(value);
  };

  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    data.forEach((value, key) => add(key, typeof value === 'string' ? value : ''));
  } else {
    Object.entries(data as Record<string, unknown>).forEach(([key, value]) => add(key, value));
  }

  // Bots that fill the hidden field get a silent success.
  if (honeypot.trim() !== '') return { ok: true };

  const service = payload.service || '';
  const name =
    payload.name ||
    [payload.firstName, payload.lastName].filter(Boolean).join(' ').trim() ||
    '';

  payload._subject =
    `[SMIC360] ${route.label}` +
    (service ? ` — ${service}` : '') +
    (name ? ` — ${name}` : '');
  payload._template = 'table';
  payload._captcha = 'false';
  if (route.cc) payload._cc = route.cc;

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(route.to)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => null)) as
      | { success?: boolean | string; message?: string }
      | null;
    const success = json ? String(json.success) === 'true' : false;
    if (res.ok && success) return { ok: true };
    return { ok: false, error: json?.message || '' };
  } catch {
    return { ok: false, error: '' };
  }
}
