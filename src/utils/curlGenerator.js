export const generateCurl = (method, url, headers = {}, body = null) => {
  let curl = `curl -X ${method.toUpperCase()} "${url}"`;

  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...headers
  };

  Object.entries(defaultHeaders).forEach(([key, val]) => {
    if (val && key.toLowerCase() !== 'common') {
      curl += ` \\\n  -H "${key}: ${val}"`;
    }
  });

  if (body && Object.keys(body).length > 0) {
    const jsonString = JSON.stringify(body, null, 2);
    curl += ` \\\n  -d '${jsonString}'`;
  }

  return curl;
};
