// This lab uses the free is.gd API so generated links are real and shareable.
// A custom code is optional; is.gd may reject a code that is already taken.
export function isValidWebUrl(value) {
  try {
    const url = new URL(value.trim());
    return (url.protocol === "https:" || url.protocol === "http:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

export function isValidShortCode(value) {
  return /^[A-Za-z0-9_]{5,30}$/.test(value);
}

export function createApiUrl(longUrl, customCode) {
  const params = new URLSearchParams({ format: "json", url: longUrl });
  if (customCode) {
    params.set("shorturl", customCode);
  }
  return `https://is.gd/create.php?${params.toString()}`;
}

export async function createShortUrl(longUrl, customCode) {
  const response = await fetch(createApiUrl(longUrl, customCode));
  if (!response.ok) {
    throw new Error("Could not connect to the shortening service. Please try again.");
  }
  const result = await response.json();
  if (result.errorcode) {
    throw new Error(result.errormessage || "This custom code is unavailable. Please try another one.");
  }
  if (!result.shorturl || !result.shorturl.startsWith("https://is.gd/")) {
    throw new Error("The shortening service returned an unexpected response.");
  }
  return result.shorturl;
}
