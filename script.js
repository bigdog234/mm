document.getElementById('proxyForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const url = document.getElementById('urlInput').value.trim();

  if (!url) {
    document.getElementById('result').textContent = 'Please enter a URL.';
    return;
  }

  // Here you would send the URL to your backend proxy (not implemented here)
  // For demonstration, just show the input
  document.getElementById('result').innerHTML =
    `You want to proxy: <b>${url}</b><br><span style="color: #ffb86c;">(Backend proxy logic needed)</span>`;
});