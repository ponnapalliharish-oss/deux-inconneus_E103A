function calculate() {

  let distance = Number(document.getElementById("distance").value);
  let hours = Number(document.getElementById("hours").value);
  let time = document.getElementById("time").value;
  let incentive = Number(document.getElementById("incentive").value);
  let expense = Number(document.getElementById("expense").value);

  let basePay = 100;
  let distancePay = distance * 10;
  let hourPay = hours * 40;
  let peakBonus = (time === "peak") ? 50 : 0;

  let totalEarning = basePay + distancePay + hourPay + peakBonus + incentive;
  let profit = totalEarning - expense;

  let resultBox = document.getElementById("result");
  if (profit >= 0) {
    resultBox.className = "profit";
    resultBox.innerText = "Profit: ₹" + profit;
  } else {
    resultBox.className = "loss";
    resultBox.innerText = "Loss: ₹" + Math.abs(profit);
  }

  document.getElementById("breakdown").innerText =
    "Base: ₹" + basePay +
    ", Distance: ₹" + distancePay +
    ", Hours: ₹" + hourPay +
    ", Time Bonus: ₹" + peakBonus +
    ", Incentives: ₹" + incentive +
    ", Expenses: ₹" + expense;

  document.getElementById("changeText").innerText =
    time === "peak"
      ? "Peak time increased earnings compared to normal hours."
      : "Normal hours result in lower earnings than peak time.";

  document.getElementById("fairnessText").innerText =
    "For similar distance and hours, earnings may differ due to time slot and incentives.";

  document.getElementById("summaryText").innerText =
    "Your profit or loss depends mainly on distance, hours worked, time slot, incentives, and expenses.";

  drawChart(totalEarning, expense, profit);
  showSection("profit");
}

function showSection(id) {
  let sections = document.getElementsByClassName("content");
  for (let i = 0; i < sections.length; i++) {
    sections[i].style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

/* Simple Bar Graph */
function drawChart(earning, expense, profit) {
  let canvas = document.getElementById("chart");
  let ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let max = Math.max(earning, expense, Math.abs(profit));
  let scale = 150 / max;

  ctx.fillStyle = "#4caf50";
  ctx.fillRect(50, 200 - earning * scale, 40, earning * scale);
  ctx.fillText("Earning", 45, 215);

  ctx.fillStyle = "#f44336";
  ctx.fillRect(130, 200 - expense * scale, 40, expense * scale);
  ctx.fillText("Expense", 125, 215);

  ctx.fillStyle = "#2196f3";
  ctx.fillRect(210, 200 - Math.abs(profit) * scale, 40, Math.abs(profit) * scale);
  ctx.fillText("Result", 215, 215);
}

