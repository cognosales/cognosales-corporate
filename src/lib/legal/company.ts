/**
 * Company facts shown on the legal pages and in the footer. The legal Markdown placeholders
 * {{SUPPORT_EMAIL}} and {{PRIVACY_OFFICER_EMAIL}} are filled from here too.
 *
 * Email addresses are display text only: never put them in a link.
 */

export const BRAND_NAME = "CognoSales";

export const LEGAL_NAME = "COGNOSALES CANADA INC.";

export const MAILING_ADDRESS = "300 - 420 West Hastings St, Vancouver, BC V6B 1L1, Canada";

/** Support and privacy requests. */
export const SUPPORT_EMAIL = "hello@cognosales.com";

export const PRIVACY_OFFICER = {
  name: "Varun Teja Marneni",
  title: "Chief Executive Officer",
  email: "varun.teja@cognosales.com",
  mailingAddress: MAILING_ADDRESS,
} as const;

/** Public origin of this site, used for canonical links and the links printed in PDFs. */
export const SITE_URL = "https://cognosales.com";
