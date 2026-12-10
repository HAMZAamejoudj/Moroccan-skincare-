export const phoneLocal = "0633760405";
export const phoneDisplay = "+212 633-760405";
// Must include the tel: scheme, otherwise browsers resolve it as a relative URL.
export const phoneE164 = "+212633760405";
export const phoneTel = `tel:${phoneE164}`;
export const whatsappUrl = "https://wa.me/212633760405";

// OWNER VERIFICATION REQUIRED: single source of truth for the public contact mailbox.
// The PHP mailer (public/send-quote.php) has its own $recipient that must match.
export const CONTACT_EMAIL = "contact@moroccanskincare.com";
