const el = document.getElementById("output");
const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  el.textContent = "Error: VITE_API_URL belum diset di .env";
} else {
  fetch(`${apiUrl}/api/hello`)
    .then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    })
    .then((data) => {
      el.textContent = data.message;
    })
    .catch((err) => {
      el.textContent = `Error: ${err.message}`;
    });
}
