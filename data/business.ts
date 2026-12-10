/*
  Business details shown on the site (footer, contact, delivery, policies).
  The defaults below are PLACEHOLDERS. Set the NEXT_PUBLIC_* variables in the hosting dashboard (no code change needed),
  or edit the defaults. See CLIENT-TO-CONFIRM.md.
*/
// NEXT_PUBLIC_* variables must be read by their exact name so Next.js includes them in the browser bundle.
const pick = (v: string | undefined, fallback: string) => (v || "").trim() || fallback;
const digits = (s: string) => s.replace(/\D/g, "");

const phone = pick(process.env.NEXT_PUBLIC_PHONE, "(607) 282-2507");

export const BIZ = {
  /** Short brand line from the logo. */
  tagline: "The Magic of Christmas, Beautifully Curated",
  est: "2026",
  name: pick(process.env.NEXT_PUBLIC_BUSINESS_NAME, "William & Co. Christmas Boutique"),
  phone,
  phoneHref: `+1${digits(phone).slice(-10)}`,
  email: pick(process.env.NEXT_PUBLIC_EMAIL, "hello@williamandco.example"),
  /** No public street address is shown until a real one is set. Separate address lines with "|" in NEXT_PUBLIC_ADDRESS, e.g. "12 Mill Rd|Boone, NC 28607" */
  address: pick(process.env.NEXT_PUBLIC_ADDRESS, "").split("|").map((l) => l.trim()).filter(Boolean),
  hours: [
    // Opening hours are not confirmed. Set NEXT_PUBLIC_HOURS (e.g. "Monday to Saturday, 9 am to 5 pm Eastern") once they are.
    ["Phone and email", pick(process.env.NEXT_PUBLIC_HOURS, "Call or email us any time")],
  ] as [string, string][],
  orderBy: pick(process.env.NEXT_PUBLIC_ORDER_BY, "December 12"),
  liveShipDays: "Monday, Tuesday and Wednesday",
};

/** True while any contact detail is still the placeholder. Used to warn in the server log at build time. */
/** True until a real email is set (NEXT_PUBLIC_EMAIL). While true, the placeholder address is never shown to visitors. */
export const EMAIL_IS_PLACEHOLDER = BIZ.email.endsWith(".example");

export const BIZ_IS_PLACEHOLDER = BIZ.email.endsWith(".example") || BIZ.phone.includes("555");
