/**
 * Lumina Global - Security & Cryptographic JWT Utilities
 * Client-side token inspection, expiration checking, and role verification.
 */

export function parseJwt(token) {
  try {
    if (!token || typeof token !== "string") return null;
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export function isTokenExpired(token) {
  if (!token) return true;
  const decoded = parseJwt(token);
  if (!decoded || !decoded.exp) return true;
  // exp is in seconds, Date.now() is in milliseconds
  // Provide 10-second buffer for clock skew
  return Date.now() >= (decoded.exp - 10) * 1000;
}

export function validateClientSession() {
  const token = localStorage.getItem("token") || localStorage.getItem("lumina_token");
  if (!token || isTokenExpired(token)) {
    return {
      isValid: false,
      user: null,
      role: null,
      reason: !token ? "NO_TOKEN" : "EXPIRED_TOKEN",
    };
  }

  let user = null;
  try {
    const rawUser = localStorage.getItem("user") || localStorage.getItem("lumina_user");
    user = rawUser ? JSON.parse(rawUser) : null;
  } catch {
    user = null;
  }

  const decoded = parseJwt(token);
  const role = user?.role || decoded?.role || "user";

  return {
    isValid: true,
    user: user || { id: decoded?.id, email: decoded?.email, role },
    role,
    decoded,
  };
}

export function clearSecurityCredentials() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("lumina_token");
  localStorage.removeItem("lumina_user");
}
