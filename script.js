const priceBox = document.getElementById("priceBox");
const ctx = document.getElementById("cryptoChart").getContext("2d");
let cryptoChart;
const cryptos = ["bitcoin", "ethereum", "litecoin"];

async function fetchData() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=" +
      cryptos.join(",") +
      "&vs_currencies=usd,zar"
  );
  const data = await res.json();

  priceBox.innerHTML = "";
  cryptos.forEach((coin) => {
    const usd = data[coin].usd;
    const zar = data[coin].zar;
    priceBox.innerHTML += `<div class='price'><label>${coin.toUpperCase()} USD</label><span>$${usd.toLocaleString()}</span><label>${coin.toUpperCase()} ZAR</label><span>R${zar.toLocaleString()}</span></div>`;
  });

  updateChart();
}

async function updateChart() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7"
  );
  const data = await res.json();
  const labels = data.prices.map((price) =>
    new Date(price[0]).toLocaleDateString()
  );
  const prices = data.prices.map((price) => price[1]);

  if (cryptoChart) cryptoChart.destroy();

  cryptoChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "BTC Price (USD)",
          data: prices,
          borderColor: "#F7931A",
          borderWidth: 2,
          pointBackgroundColor: "#FFD700",
          fill: false,
          tension: 0.2,
        },
      ],
    },
    options: { responsive: true },
  });
}

function convertCrypto() {
  const crypto = document.getElementById("cryptoSelect").value;
  const amount = parseFloat(document.getElementById("cryptoAmount").value);
  const res = document.getElementById("conversionResult");

  if (isNaN(amount)) {
    res.textContent = "Enter a valid amount.";
    return;
  }

  fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=" +
      crypto +
      "&vs_currencies=usd,zar"
  )
    .then((response) => response.json())
    .then((data) => {
      const usd = data[crypto].usd * amount;
      const zar = data[crypto].zar * amount;
      res.textContent = `${amount} ${crypto.toUpperCase()} = $${usd.toLocaleString()} / R${zar.toLocaleString()}`;
    });
}

fetchData();
setInterval(fetchData, 60000);
