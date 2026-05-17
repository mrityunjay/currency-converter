const currencies = ["USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD", "CNY", "SGD", "AED"];
const fromEl = document.getElementById("from");
const toEl = document.getElementById("to");

fromEl.innerHTML = currencies.map((c) => `<option>${c}</option>`).join("");
toEl.innerHTML = currencies.map((c) => `<option>${c}</option>`).join("");
fromEl.value = "USD";
toEl.value = "INR";

async function convert() {
  const amount = parseFloat(document.getElementById("amount").value) || 0;
  const from = fromEl.value;
  const to = toEl.value;
  const out = document.getElementById("output");
  const result = document.getElementById("result");

  result.hidden = false;
  out.textContent = "Loading…";

  try {
    const res = await fetch(
      `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`
    );
    const data = await res.json();
    if (data && data.result != null) {
      out.textContent = `${data.result.toFixed(2)} ${to}`;
    } else {
      out.textContent = "Rate unavailable";
    }
  } catch (e) {
    out.textContent = "Network error";
  }
}

document.getElementById("calc").addEventListener("click", convert);
