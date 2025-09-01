interface FetchOptions extends RequestInit {
  jwtToken?: string;
  // optionally add a `baseUrl` or `port` to dynamically change origin if needed
  baseUrl?: string;
}

async function fetchWithAuth<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { jwtToken, baseUrl, headers, ...restOptions } = options;

  // Construct full URL with baseUrl if provided
  const url = baseUrl ? `${baseUrl}${endpoint}` : endpoint;

  const authHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };

  if (jwtToken) {
    authHeaders['Authorization'] = `Bearer ${jwtToken}`;
  }

  const response = await fetch(url, {
    headers: authHeaders,
    //credentials: 'include', // send cookies if needed
    ...restOptions,
  });

  if (!response.ok) {
    // Try to parse error message from response
    const errorBody = await response.text();
    throw new Error(
      `Fetch error: ${response.status} ${response.statusText} - ${errorBody}`
    );
  }

  // Assumes JSON response, can modify to accept other types
  return response.json();
}

export default fetchWithAuth;
