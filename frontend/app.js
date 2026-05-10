async function shortenUrl() {
  const originalUrl = document.getElementById('urlInput').value;
  const res = await fetch('http://url-shortener-env.eba-iwsibhw5.ap-southeast-2.elasticbeanstalk.com/api/shorten', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ originalUrl })
  });
  const data = await res.json();
  document.getElementById('result').innerHTML =
    `Short URL: <a href="${data.shortUrl}" target="_blank">${data.shortUrl}</a>`;
}
