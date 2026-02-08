async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const resultDiv = document.getElementById("result");

  if (!amount || amount <= 0) {
    resultDiv.innerText = "Please enter a valid amount";
    return;
  }

  resultDiv.innerText = "Converting...";

  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();

    if (data.result !== "success") {
      resultDiv.innerText = "Failed to fetch rates.";
      return;
    }

    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);

    resultDiv.innerText = `${amount} ${from} = ${converted} ${to}`;
  } catch (error) {
    console.error(error);
    resultDiv.innerText = "Network error. Try again.";
  }
}
