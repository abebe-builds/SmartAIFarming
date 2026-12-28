const isPrivateLanHostname = (hostname) => {
  if (!hostname) return false;
  const host = hostname.toLowerCase();

  if (host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]") {
    return true;
  }

  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!ipv4Match) return false;

  const octets = ipv4Match.slice(1).map(Number);
  if (octets.some((n) => n < 0 || n > 255)) return false;

  const [a, b] = octets;
  // RFC 1918 private LAN ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
};

const normalizeOrigin = (value) => {
  if (!value) return null;
  try {
    const parsed = new URL(value.trim());
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    return parsed.origin;
  } catch {
    return null;
  }
};

const getAllowedCorsOrigins = () => {
  const configured = [];

  if (process.env.CORS_ORIGINS) {
    for (const item of process.env.CORS_ORIGINS.split(",")) {
      const origin = normalizeOrigin(item);
      if (origin) configured.push(origin);
    }
  }

  if (process.env.FRONTEND_URL) {
    const frontendOrigin = normalizeOrigin(process.env.FRONTEND_URL);
    if (frontendOrigin) configured.push(frontendOrigin);
  }

  return Array.from(new Set(configured));
};

const isOriginAllowed = (origin) => {
  // Allow non-browser clients (curl, health checks, server-to-server)
  if (!origin) return true;

  const normalized = normalizeOrigin(origin);
  if (!normalized) return false;

  const allowedOrigins = getAllowedCorsOrigins();
  if (allowedOrigins.includes(normalized)) return true;

  // In non-production mode without an explicit CORS_ORIGINS list,
  // allow localhost and private Wi-Fi/hotspot IPv4 origins automatically.
  if (process.env.NODE_ENV !== "production" && !process.env.CORS_ORIGINS) {
    const { hostname } = new URL(normalized);
    return isPrivateLanHostname(hostname);
  }

  return false;
};

const getFrontendBaseUrl = (req) => {
  if (process.env.FRONTEND_URL) {
    return process.env.FRONTEND_URL.trim().replace(/\/+$/, "");
  }

  if (process.env.NODE_ENV !== "production") {
    const origin = normalizeOrigin(req.get("origin"));
    if (origin) {
      const { hostname } = new URL(origin);
      if (isPrivateLanHostname(hostname)) {
        return origin;
      }
    }
  }

  return "http://localhost:8080";
};

module.exports = {
  isPrivateLanHostname,
  getAllowedCorsOrigins,
  isOriginAllowed,
  getFrontendBaseUrl,
};
