// Generates human-readable IDs like VAI-A1B2C3 for generations, images, payments.

import { customAlphabet } from "nanoid";

// Uppercase letters + digits, excluding ambiguous chars (0/O, 1/I)
const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const nanoid = customAlphabet(alphabet, 6);

/**
 * Generate a prefixed ID. Default prefix is VAI (Visionary AI).
 *
 *   generateCustomId()           → "VAI-7K9X2Q"
 *   generateCustomId("PAY")      → "PAY-A1B2C3"
 *   generateCustomId("IMG")      → "IMG-X9Y8Z7"
 */
export const generateCustomId = (prefix = "VAI") => {
  return `${prefix}-${nanoid()}`;
};
