// utils/download.js
export async function downloadWithAuth(url, fallbackName = "download.bin") {
  const token = localStorage.getItem("token");
  const res = await fetch(url, {
    method: "GET",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(msg || `Download failed (${res.status})`);
  }

  // Try to get filename from header
  const cd = res.headers.get("content-disposition") || "";
  const m = /filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i.exec(cd);
  let filename = m ? decodeURIComponent(m[1]) : fallbackName;

  const blob = await res.blob();
  const urlObj = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = urlObj;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(urlObj);
}
