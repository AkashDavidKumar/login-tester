export const decodeJwt = (token) => {
  if (!token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 3) {
    return { error: 'Invalid JWT format (must contain 3 dot-separated parts)' };
  }

  try {
    const base64UrlUrlHeader = parts[0];
    const base64Header = base64UrlUrlHeader.replace(/-/g, '+').replace(/_/g, '/');
    const headerJson = decodeURIComponent(
      atob(base64Header)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const header = JSON.parse(headerJson);

    const base64UrlPayload = parts[1];
    const base64Payload = base64UrlPayload.replace(/-/g, '+').replace(/_/g, '/');
    const payloadJson = decodeURIComponent(
      atob(base64Payload)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(payloadJson);

    const nowSeconds = Math.floor(Date.now() / 1000);
    const isExpired = payload.exp ? payload.exp < nowSeconds : false;
    const expiresAtDate = payload.exp ? new Date(payload.exp * 1000).toLocaleString() : 'N/A';
    const issuedAtDate = payload.iat ? new Date(payload.iat * 1000).toLocaleString() : 'N/A';

    return {
      header,
      payload,
      userId: payload.id || payload._id || payload.sub || 'N/A',
      email: payload.email || 'N/A',
      role: payload.role || 'N/A',
      issuedAt: issuedAtDate,
      expiresAt: expiresAtDate,
      isExpired,
      signature: parts[2] ? `${parts[2].slice(0, 10)}...` : 'N/A'
    };
  } catch (err) {
    return { error: `Failed to decode JWT: ${err.message}` };
  }
};
