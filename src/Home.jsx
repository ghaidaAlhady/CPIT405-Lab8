import React, { useState } from "react";
import { createShortUrl, isValidShortCode, isValidWebUrl } from "./urlService.js";

export default function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleShorten(event) {
    event.preventDefault();
    setError("");
    setShortUrl("");
    setCopied(false);

    const url = longUrl.trim();
    const code = shortCode.trim();
    if (!isValidWebUrl(url)) {
      setError("Enter a valid URL starting with https:// or http://.");
      return;
    }
    if (code && !isValidShortCode(code)) {
      setError("Custom codes must have 5–30 letters, numbers, or underscores.");
      return;
    }

    setLoading(true);
    try {
      const result = await createShortUrl(url, code);
      setShortUrl(result);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function copyShortUrl() {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
    } catch {
      setError("Copy is not available here. You can select the link and copy it manually.");
    }
  }

  return (
    <main className="page">
      <h1>Link Shrinker</h1>
      <form onSubmit={handleShorten}>
        <div className="field">
          <label htmlFor="long-url">Long URL:</label>
          <input
            id="long-url"
            type="url"
            placeholder="https://react.dev/learn/reusing-logic-with-custom-hooks"
            value={longUrl}
            onChange={(event) => setLongUrl(event.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="short-code">Enter short code:</label>
          <input
            id="short-code"
            type="text"
            placeholder="react101 (optional)"
            value={shortCode}
            onChange={(event) => setShortCode(event.target.value)}
            maxLength="30"
          />
        </div>
        <div className="actions">
          <button className="shorten-button" type="submit" disabled={loading}>
            {loading ? "Shortening..." : "Shorten"}
          </button>
        </div>
      </form>

      <section className="result" aria-live="polite">
        <h2>Short URL</h2>
        {error && <p className="message error" role="alert">{error}</p>}
        <div className="result-box">
          {shortUrl ? (
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>
          ) : (
            <span className="placeholder">{loading ? "Creating short link..." : "Your shortened URL will appear here"}</span>
          )}
        </div>
        {shortUrl && (
          <button className="copy-button" type="button" onClick={copyShortUrl}>
            {copied ? "Copied!" : "Copy link"}
          </button>
        )}
      </section>
      <p className="note">Leave the short code empty to generate one automatically.</p>
    </main>
  );
}
