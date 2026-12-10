/**
 * Contact helpers.
 *
 * The address is stored reversed so it never appears as readable text in the
 * page markup. Email links are only assembled when the visitor clicks.
 */
const REVERSED_ADDRESS = "moc.liamg@seijebgnikeht";

const getAddress = () => REVERSED_ADDRESS.split("").reverse().join("");

const encodeParams = (params: Record<string, string>) =>
  // URLSearchParams turns spaces into "+", which mail clients display literally.
  new URLSearchParams(params).toString().replace(/\+/g, "%20");

export function buildInquiryMailto(
  subject = "Lamborghini Revuelto inquiry",
  body = "I would like to be contacted about the Lamborghini Revuelto."
) {
  return `mailto:${getAddress()}?${encodeParams({ subject, body })}`;
}

export function buildInquiryGmail(
  subject = "Lamborghini Revuelto inquiry",
  body = "I would like to be contacted about the Lamborghini Revuelto."
) {
  return `https://mail.google.com/mail/?${encodeParams({
    view: "cm",
    fs: "1",
    to: getAddress(),
    su: subject,
    body,
  })}`;
}

/**
 * Opens a pre-filled composition window. Webmail is used first so the action
 * works even when no desktop mail client is configured; if the popup is
 * blocked, fall back to the visitor's default mail app.
 */
export function openInquiryEmail(subject?: string, body?: string) {
  if (typeof window === "undefined") return;
  const composeWindow = window.open(buildInquiryGmail(subject, body), "_blank");
  if (!composeWindow) {
    window.location.href = buildInquiryMailto(subject, body);
  }
}
