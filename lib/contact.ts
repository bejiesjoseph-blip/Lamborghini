/**
 * Contact helpers.
 *
 * The address is stored reversed so it never appears as readable text in the
 * page markup. The mailto URL is only assembled when the visitor clicks.
 */
const REVERSED_ADDRESS = "moc.liamg@seijebgnikeht";

const getAddress = () => REVERSED_ADDRESS.split("").reverse().join("");

export function buildInquiryMailto(
  subject = "Lamborghini Revuelto inquiry",
  body = "I would like to be contacted about the Lamborghini Revuelto."
) {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${getAddress()}?${params.toString()}`;
}

export function openInquiryEmail(subject?: string, body?: string) {
  if (typeof window === "undefined") return;
  window.location.href = buildInquiryMailto(subject, body);
}
