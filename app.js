/* EduMarket — shared JS: highlight active nav + page-specific behavior */

// Highlight current nav link
(function () {
  var page = document.body.dataset.page;
  if (!page) return;
  var links = document.querySelectorAll(".nav a[data-nav]");
  links.forEach(function (a) {
    if (a.dataset.nav === page) a.classList.add("active");
  });
})();

// ========== SHOP: Java Terminal ==========
(function () {
  var form = document.getElementById("terminal-form");
  if (!form) return;
  var log = document.getElementById("terminal-log");
  var input = document.getElementById("terminal-input");
  var balance = 0;
  var awaitingDeposit = false;

  function print() {
    for (var i = 0; i < arguments.length; i++) {
      var div = document.createElement("div");
      var txt = arguments[i];
      if (typeof txt === "string" && txt.indexOf("> ") === 0) div.className = "in";
      div.textContent = txt || "\u00A0";
      log.appendChild(div);
    }
    log.scrollTop = log.scrollHeight;
  }

  function menu() {
    print("", "--- TUT Digital Prototype Menu ---", "1. Deposit Wallet Funds", "2. Check Balance", "3. Exit", "Select an option:");
  }

  print("--- TUT Digital Prototype Menu ---", "1. Deposit Wallet Funds", "2. Check Balance", "3. Exit", "Select an option:");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (!v) return;
    print("> " + v);

    if (awaitingDeposit) {
      var amt = parseFloat(v);
      if (!isNaN(amt) && amt > 0) {
        balance += amt;
        print("Successfully added R" + amt.toFixed(2));
      } else {
        print("Error: Deposit must be positive.");
      }
      awaitingDeposit = false;
      menu();
    } else {
      switch (v) {
        case "1":
          print("Enter deposit amount (ZAR):");
          awaitingDeposit = true;
          break;
        case "2":
          print("Your current balance is: R" + balance.toFixed(2), "", "Select an option:");
          break;
        case "3":
          print("Exiting application.");
          break;
        default:
          print("Invalid selection. Try 1, 2, or 3.", "", "Select an option:");
      }
    }
    input.value = "";
  });
})();

// ========== ANALYTICS: live projections ==========
(function () {
  var subsEl = document.getElementById("subs");
  if (!subsEl) return;
  var txnsEl = document.getElementById("txns");
  var subsVal = document.getElementById("subs-val");
  var txnsVal = document.getElementById("txns-val");
  var kpiRev = document.getElementById("kpi-revenue");
  var kpiProfit = document.getElementById("kpi-profit");
  var chart = document.getElementById("chart");
  var tbody = document.getElementById("projection-body");

  var FIXED = 450, PS = 50, PT = 150;

  function render() {
    var x = parseInt(subsEl.value, 10);
    var y = parseInt(txnsEl.value, 10);
    subsVal.textContent = x;
    txnsVal.textContent = y;

    var revenue = x * PS + y * PT;
    var profit = revenue - FIXED;
    kpiRev.textContent = "R" + revenue.toLocaleString();
    kpiProfit.textContent = "R" + profit.toLocaleString();

    var proj = [];
    for (var i = 0; i < 12; i++) {
      var g = Math.pow(1.05, i);
      var s = Math.round(x * g), t = Math.round(y * g);
      proj.push({ m: i + 1, s: s, t: t, r: s * PS + t * PT });
    }
    var max = Math.max.apply(null, proj.map(function (p) { return p.r; })) || 1;

    chart.innerHTML = proj.map(function (p) {
      var h = (p.r / max) * 200;
      return '<div class="bar"><div class="bar-fill" title="Month ' + p.m + ': R' + p.r + '" style="height:' + h + 'px"></div><div class="bar-label">M' + p.m + '</div></div>';
    }).join("");

    tbody.innerHTML = proj.map(function (p) {
      return '<tr><td>Month ' + p.m + '</td><td style="text-align:right">' + p.s + '</td><td style="text-align:right">' + p.t + '</td><td style="text-align:right;font-family:ui-monospace,monospace">R' + p.r.toLocaleString() + '</td></tr>';
    }).join("");
  }

  subsEl.addEventListener("input", render);
  txnsEl.addEventListener("input", render);
  render();
})();
