// Bcrypt-based password hashing & verification.

import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

/**
 * Hash a plain-text password.
 */
export const hashPassword = async (plainPassword) => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(plainPassword, salt);
};

/**
 * Compare plain text against a stored hash.
 */
export const comparePassword = async (plainPassword, hashedPassword) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};
