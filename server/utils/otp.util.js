// 6-digit numeric OTP generator for forgot-password flow.

/**
 * Generate a 6-digit OTP as a string ("000000"–"999999").
 */
export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Compute an expiry date `minutes` into the future.
 * Default 10 minutes — matches the TTL on the otp.model.
 */
export const getOTPExpiry = (minutes = 10) => {
  return new Date(Date.now() + minutes * 60 * 1000);
};
