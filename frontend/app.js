async function shortenUrl() {
  const originalUrl = document.getElementById('urlInput').value;
  const res = await fetch('http://localhost:5000/api/shorten', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ originalUrl })
  });
  const data = await res.json();
  document.getElementById('result').innerHTML =
    `Short URL: <a href="${data.shortUrl}" target="_blank">${data.shortUrl}</a>`;
}
