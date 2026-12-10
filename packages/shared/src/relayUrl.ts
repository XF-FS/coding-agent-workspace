export function normalizeSecureRelayUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (
      url.protocol !== "https:" ||
      url.username.length > 0 ||
      url.password.length > 0 ||
      url.search.length > 0 ||
      url.hash.length > 0 ||
      !/^\/+$/u.test(url.pathname)
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

export function isSecureRelayUrl(value: string): boolean {
  return normalizeSecureRelayUrl(value) !== null;
}

export function isUpstreamT3Hostname(hostname: string): boolean {
  return /(^|\.)t3\.codes\.?$/iu.test(hostname);
}

/** A fork must not reconnect to the upstream deployment using a saved link. */
export function normalizeSelfHostedRelayUrl(value: string): string | null {
  const origin = normalizeSecureRelayUrl(value);
  if (!origin) return null;
  return isUpstreamT3Hostname(new URL(origin).hostname) ? null : origin;
}
